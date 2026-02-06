import { NextRequest, NextResponse } from "next/server";
import { ref, get } from "firebase/database";
import { database } from "@/lib/firebase";
import { getUserProgress as getFirebaseUserProgress, getLessonProgress, getChallengesByLesson, getChallengeOptions, getChallengeProgress } from "@/lib/firebase-db";

export const dynamic = "force-dynamic";

export const GET = async (request: NextRequest) => {
  try {
    const searchParams = request.nextUrl.searchParams;
    const userId = searchParams.get('userId');
    const courseId = searchParams.get('courseId');

    console.log("🔍 API /units called with userId:", userId, "courseId:", courseId);

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    if (!courseId) {
      return NextResponse.json({ error: "courseId is required" }, { status: 400 });
    }

    // 1. Fetch User Progress
    let userProgress: any;
    try {
      userProgress = await getFirebaseUserProgress(userId);
    } catch (e) {
      console.error("Failed to get user progress:", e);
      // Continue, assuming no progress
    }
    console.log("👤 User progress:", userProgress ? "Found" : "Not Found");

    // 2. Fetch Course
    let courseName = "C Programming";
    try {
      const courseRef = ref(database, `courses/${courseId}`);
      const courseSnapshot = await get(courseRef);
      const courseData = courseSnapshot.exists() ? courseSnapshot.val() : null;
      if (courseData?.title) courseName = courseData.title;
    } catch (e) {
      console.error("Failed to fetch course:", e);
    }
    console.log("📘 Course found:", courseName);

    // 3. Fetch Lessons
    let allLessons: any[] = [];
    try {
      const lessonsRef = ref(database, "lessons");
      const snapshot = await get(lessonsRef);
      if (snapshot.exists()) {
        allLessons = Object.values(snapshot.val());
      }
    } catch (e) {
      console.error("Failed to fetch lessons:", e);
      return NextResponse.json([]);
    }

    // Filter
    const filteredLessons = allLessons.filter(lesson =>
      lesson && (lesson.courseId === courseId || lesson.courseName === courseName)
    );

    if (filteredLessons.length === 0) {
      return NextResponse.json([]);
    }

    // Group
    const lessonsByUnit = new Map<string, any[]>();
    for (const lesson of filteredLessons) {
      if (!lesson) continue;
      const unitName = lesson.unitName || "Unknown Unit";
      if (!lessonsByUnit.has(unitName)) lessonsByUnit.set(unitName, []);
      lessonsByUnit.get(unitName)!.push(lesson);
    }

    // Build Units
    const units: any[] = [];
    let unitOrder = 1;
    const entries = Array.from(lessonsByUnit.entries());

    for (const [unitName, lessons] of entries) {
      try {
        // Sort lessons
        const sortedLessons = lessons.sort((a: any, b: any) => (a.order || 0) - (b.order || 0));

        // Details
        const lessonsWithDetails = await Promise.all(
          sortedLessons.map(async (lesson: any) => {
            if (!lesson || !lesson.id) return null;
            try {
              // Lesson Progress
              let lessonProgressData = null;
              if (userProgress && userProgress.userId) {
                try {
                  lessonProgressData = await getLessonProgress(userProgress.userId, lesson.id);
                } catch (err) { console.error(`Error fetching lesson progress ${lesson.id}`, err); }
              }

              // Challenges
              let challenges: any[] = [];
              try {
                challenges = await getChallengesByLesson(lesson.id);
              } catch (err) { console.error(`Error fetching challenges for ${lesson.id}`, err); }

              // Challenge Details
              const challengesWithDetails = await Promise.all(
                challenges.map(async (challenge: any) => {
                  try {
                    if (!challenge.id) return challenge;
                    const challengeOptions = await getChallengeOptions(challenge.id);
                    let challengeProgress = null;
                    if (userProgress?.userId) {
                      challengeProgress = await getChallengeProgress(userProgress.userId, challenge.id);
                    }
                    return {
                      ...challenge,
                      challengeOptions,
                      challengeProgress: challengeProgress ? [challengeProgress] : []
                    };
                  } catch (e) {
                    console.error(`Error processing challenge ${challenge.id}:`, e);
                    return challenge;
                  }
                })
              );

              return {
                ...lesson,
                completed: lessonProgressData?.completed || false,
                completionPercentage: lessonProgressData?.completionPercentage || 0,
                xpEarned: lessonProgressData?.xpEarned || 0,
                heartsEarned: lessonProgressData?.heartsEarned || 0,
                challenges: challengesWithDetails,
              };
            } catch (e) {
              console.error(`Error processing lesson ${lesson.id}:`, e);
              return lesson;
            }
          })
        );

        const validLessons = lessonsWithDetails.filter(l => l !== null);
        const unitId = sortedLessons[0]?.unitId || `unit-${unitOrder}`;

        units.push({
          id: unitId,
          title: unitName,
          description: `${validLessons.length} lessons`,
          order: unitOrder,
          lessons: validLessons,
        });
        unitOrder++;
      } catch (err) {
        console.error(`Error processing unit ${unitName}:`, err);
      }
    }

    units.sort((a, b) => a.order - b.order);
    return NextResponse.json(units);

  } catch (error) {
    console.error("❌ CRITICAL API ERROR:", error);
    return NextResponse.json({ error: "Failed to fetch units", details: String(error) }, { status: 500 });
  }
};
