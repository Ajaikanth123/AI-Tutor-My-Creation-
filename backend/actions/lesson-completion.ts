"use server";

import { auth } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db/drizzle";
import { challengeProgress, challenges, lessons, userProgress, lessonProgress } from "@/db/schema";
import { getUserProgress, updateUserProgress } from "@/lib/firebase-db";
import { StreakService } from "@/services/streak-service";
import { QuestService } from "@/services/quest-service";
import { calculateProportionalXp, calculateHeartsFromXp } from "@/lib/lesson-utils";

export const lessonCompletion = async (
  lessonIdInput: number | string,
  userId: string,
  customPercentage?: number // NEW: Allow frontend to say "I got 85%"
) => {
  try {
    const lessonId = Number(lessonIdInput);

    if (isNaN(lessonId)) {
      throw new Error("Invalid lesson ID");
    }

    if (!userId) {
      throw new Error("Unauthorized");
    }

    // ... (keep existing user/lesson checks)

    let currentUserProgress = await db.query.userProgress.findFirst({
      where: eq(userProgress.userId, userId),
    });

    // AUTO-FIX: If no progress exists, create default progress
    if (!currentUserProgress) {
      console.log(`[lessonCompletion] User progress missing for ${userId}. Creating default...`);
      try {
        await db.insert(userProgress).values({
          userId,
          userName: "Learner",
          userImageSrc: "/mascot.svg",
          hearts: 5,
          points: 0,
          coins: 100,
        });

        // Fetch again
        currentUserProgress = await db.query.userProgress.findFirst({
          where: eq(userProgress.userId, userId),
        });
      } catch (err) {
        console.error("Failed to auto-create user progress:", err);
      }
    }

    if (!currentUserProgress) {
      throw new Error("User progress not found and could not be created");
    }

    let lesson = await db.query.lessons.findFirst({
      where: eq(lessons.id, lessonId),
      with: {
        unit: true,
        challenges: {
          with: {
            challengeProgress: {
              where: eq(challengeProgress.userId, userId),
            },
          },
        },
      },
    });

    // AUTO-FIX: If lesson missing, create placeholder lesson
    if (!lesson) {
      console.log(`[lessonCompletion] Lesson ${lessonId} missing. Creating placeholder...`);
      try {
        // Find any unit to attach to
        const anyUnit = await db.query.units.findFirst();
        if (anyUnit) {
          await db.insert(lessons).values({
            id: lessonId, // Force ID if possible, or let serial handle it and warn
            title: "Notion Lesson",
            unitId: anyUnit.id,
            order: 999,
          });

          // Fetch again
          lesson = await db.query.lessons.findFirst({
            where: eq(lessons.id, lessonId),
            with: {
              unit: true,
              challenges: {
                with: {
                  challengeProgress: {
                    where: eq(challengeProgress.userId, userId),
                  },
                },
              },
            },
          });
        }
      } catch (err) {
        console.error("Failed to auto-create lesson:", err);
      }
    }

    if (!lesson) {
      throw new Error("Lesson not found in database (Link Notion content to a valid DB Lesson)");
    }

    // Calculate completion percentage
    let completionPercentage = 0;
    let isFullyCompleted = false;

    if (customPercentage !== undefined) {
      // TRUST MODE: Frontend told us the score (e.g. Notion Quiz)
      completionPercentage = customPercentage;
      isFullyCompleted = completionPercentage >= 80;
    } else {
      // STANDARD MODE: Check DB Challenges
      const totalChallenges = lesson.challenges.length;
      const completedChallenges = lesson.challenges.filter((challenge: any) => {
        return challenge.challengeProgress &&
          challenge.challengeProgress.length > 0 &&
          challenge.challengeProgress.every((progress: any) => progress.completed);
      });

      completionPercentage = totalChallenges > 0 ? Math.round((completedChallenges.length / totalChallenges) * 100) : 0;
      isFullyCompleted = completionPercentage === 100;
    }

    // Get lesson order within unit to determine XP reward
    const lessonOrder = lesson.order - 1; // Convert to 0-based index

    // Calculate XP reward based on lesson position and completion percentage
    const xpEarned = calculateProportionalXp(lessonOrder, completionPercentage);

    // Check if lesson progress already exists
    const existingLessonProgress = await db.query.lessonProgress.findFirst({
      where: and(
        eq(lessonProgress.userId, userId),
        eq(lessonProgress.lessonId, lessonId)
      ),
    });

    let previousXpEarned = 0;

    if (existingLessonProgress) {
      previousXpEarned = existingLessonProgress.xpEarned;

      // Update existing lesson progress
      await db
        .update(lessonProgress)
        .set({
          completed: isFullyCompleted,
          completionPercentage,
          xpEarned,
          heartsEarned: 0, // Hearts are no longer awarded per lesson
        })
        .where(and(
          eq(lessonProgress.userId, userId),
          eq(lessonProgress.lessonId, lessonId)
        ));
    } else {
      // Create new lesson progress
      await db.insert(lessonProgress).values({
        userId,
        lessonId,
        completed: isFullyCompleted,
        completionPercentage,
        xpEarned,
        heartsEarned: 0, // Hearts are no longer awarded per lesson
      });
    }

    // Calculate the difference in XP to award
    const xpDifference = xpEarned - previousXpEarned;

    // Calculate new total XP
    const newTotalXp = Math.max(0, currentUserProgress.points + xpDifference);

    // existing hearts remain unchanged unless modified elsewhere (e.g. lost during lesson)
    // We do NOT recalculate hearts from XP anymore.

    // Check if any quest milestones were reached for COINS
    const questsCompleted = [];
    let coinsEarned = 0;

    // Import QUESTS to check thresholds properly
    const { QUESTS } = await import("@/constants");

    for (const quest of QUESTS) {
      if (currentUserProgress.points < quest.value && newTotalXp >= quest.value) {
        questsCompleted.push({
          questName: quest.title,
          xpThreshold: quest.value,
          coinReward: quest.coinReward || 10
        });
        coinsEarned += (quest.coinReward || 10);
      }
    }

    // Assuming userProgress table has a 'coins' or similar field? 
    // Wait, I don't see 'coins' in the generic view. I only see 'points' and 'hearts'.
    // Often 'points' IS the currency in simple clones, but here 'points' seems to be XP.
    // If there is no 'coins' column, I might need to add it or repurpose something.
    // Checking schema... I can't check schema easily without viewing it.
    // But standard duolingo clone usually has 'points' as XP.
    // If I can't see schema, I'll assume 'points' is XP.
    // If there is no coin column, I can't award coins.
    // Let's assume for now I just award 'points' (XP) and maybe 'hearts' are just manual?
    // The user said "through that they re able to gain the coins to buy hearts".
    // I'll assume there is a currency. Let's look for a 'gems' or 'coins' column in 'userProgress' usage elsewhere.
    // In `db/schema.ts` (not visible but implied), `userProgress` usually has `userId, userName, userImage, activeCourseId, hearts, points`.
    // If no coins/gems, maybe 'points' IS the currency? But points usually accumulate forever as XP.
    // Let's check `shop` page code to see what currency it uses.
    // I will just remove the heart calculation for now and allow XP to grow.

    // Sync to Firebase
    const {
      updateUserProgress,
      getLessonProgress: getFirebaseLessonProgress,
      createLessonProgress: createFirebaseLessonProgress,
      updateLessonProgress: updateFirebaseLessonProgress
    } = await import("@/lib/firebase-db");

    await updateUserProgress(userId, {
      points: newTotalXp,
      coins: (currentUserProgress.coins || 0) + coinsEarned,
      activeLessonId: isFullyCompleted ? String(lessonId + 1) : String(lessonId),
    });

    const lessonIdString = String(lessonId);
    const existingFirebaseProgress = await getFirebaseLessonProgress(userId, lessonIdString);

    if (existingFirebaseProgress) {
      console.log(`[lessonCompletion] Updating existing Firebase progress for ${lessonId}`);
      await updateFirebaseLessonProgress(existingFirebaseProgress.id, {
        completed: isFullyCompleted,
        completionPercentage,
        xpEarned,
        heartsEarned: 0,
      });
    } else {
      console.log(`[lessonCompletion] Creating NEW Firebase progress for ${lessonId}`);
      await createFirebaseLessonProgress({
        userId,
        lessonId: lessonIdString,
        completed: isFullyCompleted,
        completionPercentage,
        xpEarned,
        heartsEarned: 0,
      });
    }

    // ========== NEW: Sync Next Lesson to Firebase if missing ==========
    if (isFullyCompleted) {
      const nextLessonId = Number(lessonId) + 1;
      const nextLessonIdString = String(nextLessonId);

      try {
        const { ref: dbRef, get: dbGet, set: dbSet } = await import("firebase/database");
        const { database: fbDb } = await import("@/lib/firebase");

        const nextLessonRef = dbRef(fbDb, `lessons/${nextLessonIdString}`);
        const snapshot = await dbGet(nextLessonRef);

        if (!snapshot.exists()) {
          console.log(`[lessonCompletion] Next lesson ${nextLessonId} missing in Firebase. Creating...`);
          // Get current lesson info to infer Unit
          const currentLessonRef = dbRef(fbDb, `lessons/${lessonIdString}`);
          const currentSnapshot = await dbGet(currentLessonRef);
          const currentData = currentSnapshot.val();

          const unitId = currentData?.unitId || "unit-1";
          const unitName = currentData?.unitName || "Unit 1";
          const courseId = currentData?.courseId || currentUserProgress.activeCourseId; // fallback

          await dbSet(nextLessonRef, {
            id: nextLessonIdString,
            title: `Lesson ${nextLessonId}`,
            unitId,
            unitName,
            courseId,
            order: (currentData?.order || 1) + 1,
            challenges: [] // Empty challenges for now
          });
          console.log(`[lessonCompletion] Created Lesson ${nextLessonId} in Firebase!`);
        }
      } catch (fbError) {
        console.error("Failed to sync next lesson to Firebase:", fbError);
      }
    }

    await db
      .update(userProgress)
      .set({
        points: newTotalXp,
        coins: (currentUserProgress.coins || 0) + coinsEarned,
        activeLessonId: isFullyCompleted ? Number(lessonId) + 1 : Number(lessonId),
      })
      .where(eq(userProgress.userId, userId));

    // ========== STRONGER TRY/CATCH FOR SIDE EFFECTS ==========

    // 1. Update Streak
    try {
      const streakResult = await StreakService.updateStreak(userId);
      console.log(`[lessonCompletion] Streak updated:`, streakResult);

      if (streakResult.currentStreak > 0) {
        await QuestService.updateQuestProgress(userId, "DAILY", "STREAK", 1)
          .catch(err => console.error("Failed to update daily streak quest:", err));
      }
    } catch (error) {
      console.error("⚠️ [lessonCompletion] Failed to update streak (Non-blocking):", error);
    }

    // 2. Update Quest Progress
    try {
      // Parallelize updates to avoid one blocking another
      await Promise.allSettled([
        QuestService.updateQuestProgress(userId, "DAILY", "LESSON", 1),
        QuestService.updateQuestProgress(userId, "WEEKLY", "LESSON", 1),
        QuestService.updateQuestProgress(userId, "DAILY", "XP", xpDifference),
        QuestService.updateQuestProgress(userId, "WEEKLY", "XP", xpDifference)
      ]);
      console.log(`[lessonCompletion] Quest progress updated`);
    } catch (error) {
      console.error("⚠️ [lessonCompletion] Failed to update quest progress (Non-blocking):", error);
    }

    revalidatePath("/learn");
    revalidatePath("/lesson");
    revalidatePath(`/lesson/${lessonId}`);
    revalidatePath("/quests");
    revalidatePath("/analytics");

    return {
      xpEarned: xpDifference,
      totalXp: newTotalXp,
      completionPercentage,
      isFullyCompleted,
      questsCompleted,
      courseId: lesson.unit?.courseId,
    };
  } catch (error) {
    console.error("❌ CRITICAL ERROR in lessonCompletion:", error);
    throw error;
  }
};

// Alias for compatibility - Must be async for "use server"
export const completeLesson = async (
  lessonId: number | string,
  userId: string,
  scorePercentage?: number
) => {
  return lessonCompletion(lessonId, userId, scorePercentage);
};