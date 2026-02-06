/**
 * Migration script to update the lesson system with chapter-based XP rewards
 * This script will:
 * 1. Add XP rewards to existing lessons based on their position
 * 2. Create lesson progress entries for existing users
 * 3. Update the database schema
 */

// Load environment variables
import * as dotenv from 'dotenv';
import * as path from 'path';

// Load .env file from the project root
dotenv.config({ path: path.resolve(__dirname, '../.env') });

import { db } from "@/db/drizzle";
import { lessons, lessonProgress, userProgress } from "@/db/schema";
import { getLessonXpReward } from "@/lib/lesson-utils";
import { eq } from "drizzle-orm";

async function migrateLessonSystem() {
  console.log("Starting lesson system migration...");

  try {
    // 1. Update existing lessons with XP rewards
    console.log("Updating lessons with XP rewards...");
    
    const allLessons = await db.query.lessons.findMany({
      orderBy: (lessons, { asc }) => [asc(lessons.unitId), asc(lessons.order)],
    });

    for (const lesson of allLessons) {
      const xpReward = getLessonXpReward(lesson.order - 1); // Convert to 0-based index
      
      await db
        .update(lessons)
        .set({ xpReward })
        .where(eq(lessons.id, lesson.id));
      
      console.log(`Updated lesson ${lesson.id} (${lesson.title}) with ${xpReward} XP`);
    }

    // 2. Create lesson progress entries for existing users
    console.log("Creating lesson progress entries for existing users...");
    
    const allUsers = await db.query.userProgress.findMany();
    
    for (const user of allUsers) {
      console.log(`Processing user: ${user.userId}`);
      
      // For each lesson, create a progress entry if it doesn't exist
      for (const lesson of allLessons) {
        const existingProgress = await db.query.lessonProgress.findFirst({
          where: eq(lessonProgress.userId, user.userId) && eq(lessonProgress.lessonId, lesson.id),
        });

        if (!existingProgress) {
          await db.insert(lessonProgress).values({
            userId: user.userId,
            lessonId: lesson.id,
            completed: false,
            completionPercentage: 0,
            xpEarned: 0,
            heartsEarned: 0,
          });
        }
      }
    }

    console.log("Migration completed successfully!");
    
  } catch (error) {
    console.error("Migration failed:", error);
    throw error;
  }
}

// Run the migration
if (require.main === module) {
  migrateLessonSystem()
    .then(() => {
      console.log("Migration script completed");
      process.exit(0);
    })
    .catch((error) => {
      console.error("Migration script failed:", error);
      process.exit(1);
    });
}

export { migrateLessonSystem };