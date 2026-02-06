/**
 * Helper script to find lesson IDs for a specific course
 * 
 * Usage:
 * 1. Make sure your database is seeded
 * 2. Run: npm run db:studio (to open Drizzle Studio)
 * 3. Or run this script: npx tsx scripts/find-lesson-ids.ts
 */

import { neon } from "@neondatabase/serverless";
import "dotenv/config";
import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";

import * as schema from "@/db/schema";

const sql = neon(process.env.DATABASE_URL!);
const db = drizzle(sql, { schema });

const findLessonIds = async () => {
  try {
    console.log("\n🔍 Finding lesson IDs for all courses...\n");

    // Get all courses
    const courses = await db.query.courses.findMany({
      with: {
        units: {
          orderBy: (units, { asc }) => [asc(units.order)],
          with: {
            lessons: {
              orderBy: (lessons, { asc }) => [asc(lessons.order)],
            },
          },
        },
      },
    });

    for (const course of courses) {
      console.log(`\n📚 ${course.title.toUpperCase()}`);
      console.log("=".repeat(50));

      for (const unit of course.units) {
        console.log(`\n  📖 ${unit.title}: ${unit.description}`);
        
        for (const lesson of unit.lessons) {
          console.log(`    ✓ Lesson ID: ${lesson.id} | Order: ${lesson.order} | Title: ${lesson.title}`);
        }
      }
    }

    console.log("\n\n💡 TIP: Use these lesson IDs in app/lesson/quiz.tsx");
    console.log("   to assign specific video playlists to each lesson.\n");

  } catch (error) {
    console.error("❌ Error:", error);
  }
};

void findLessonIds();
