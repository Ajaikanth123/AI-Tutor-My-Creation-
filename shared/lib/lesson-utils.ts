import { LESSON_XP_REWARDS, HEART_XP_THRESHOLDS } from "@/constants";

/**
 * Get the XP reward for a lesson based on its position in the chapter
 * @param lessonOrder - The order of the lesson within its unit (0-based)
 * @returns The XP reward for this lesson
 */
export function getLessonXpReward(lessonOrder: number): number {
  // Each chapter has 5 lessons, so we use modulo to get position within chapter
  const positionInChapter = lessonOrder % 5;
  return LESSON_XP_REWARDS[positionInChapter] || 20;
}

/**
 * Get the chapter number for a lesson based on its order
 * @param lessonOrder - The order of the lesson within its unit (0-based)
 * @returns The chapter number (1-based)
 */
export function getChapterNumber(lessonOrder: number): number {
  return Math.floor(lessonOrder / 5) + 1;
}

/**
 * Get the lesson number within its chapter
 * @param lessonOrder - The order of the lesson within its unit (0-based)
 * @returns The lesson number within the chapter (1-5)
 */
export function getLessonNumberInChapter(lessonOrder: number): number {
  return (lessonOrder % 5) + 1;
}

/**
 * Calculate proportional XP based on completion percentage
 * @param lessonOrder - The order of the lesson within its unit (0-based)
 * @param completionPercentage - The completion percentage (0-100)
 * @returns The proportional XP earned
 */
export function calculateProportionalXp(lessonOrder: number, completionPercentage: number): number {
  const maxXp = getLessonXpReward(lessonOrder);
  return Math.round((maxXp * completionPercentage) / 100);
}

/**
 * Calculate hearts based on total XP earned (quest completion)
 * @param totalXp - The total XP earned by the user
 * @returns The number of hearts earned (0-5)
 */
export function calculateHeartsFromXp(totalXp: number): number {
  let hearts = 0;
  
  for (let i = 0; i < HEART_XP_THRESHOLDS.length; i++) {
    if (totalXp >= HEART_XP_THRESHOLDS[i]) {
      hearts = i + 1; // Hearts are 1-based (1-5)
    } else {
      break;
    }
  }
  
  return Math.min(hearts, 5); // Cap at 5 hearts
}

/**
 * Get the next XP threshold for earning a heart
 * @param totalXp - The total XP earned by the user
 * @returns The next XP threshold or null if all hearts are earned
 */
export function getNextHeartThreshold(totalXp: number): number | null {
  for (const threshold of HEART_XP_THRESHOLDS) {
    if (totalXp < threshold) {
      return threshold;
    }
  }
  return null; // All hearts earned
}