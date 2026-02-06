
"use server";

import { revalidatePath } from "next/cache";
import { UserProgressService } from "@/services/user-service";

/**
 * SERVER ACTIONS
 * These serve as the bridge between the Frontend and the Backend Services.
 * Responsibilities: Auth checks, Revalidation, and Error Handling for the UI.
 */

export const refillHearts = async (userId: string) => {
  if (!userId) throw new Error("Unauthorized");

  try {
    await UserProgressService.refillHearts(userId);

    revalidatePath("/learn");
    revalidatePath("/quests");
    revalidatePath("/store");
  } catch (error: any) {
    throw new Error(error.message || "Failed to refill hearts");
  }
};

export const claimQuest = async (userId: string, questTitle: string) => {
  if (!userId) throw new Error("Unauthorized");

  try {
    await UserProgressService.claimQuestReward(userId, questTitle);

    revalidatePath("/learn");
    revalidatePath("/quests");
    revalidatePath("/store");
  } catch (error: any) {
    throw new Error(error.message || "Failed to claim reward");
  }
};

export const reduceHearts = async (userId: string) => {
  if (!userId) throw new Error("Unauthorized");

  try {
    await UserProgressService.reduceHeart(userId);

    revalidatePath("/learn");
    revalidatePath("/quests");
    revalidatePath("/store");
    revalidatePath("/quiz");
  } catch (error: any) {
    throw new Error(error.message || "Failed to reduce hearts");
  }
};
// ... (existing imports)
import { getUserId } from "@/lib/firebase-admin";

export const updateActiveCourse = async (courseId: number | string) => {
  const userId = await getUserId();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  try {
    await UserProgressService.updateSync(userId, { activeCourseId: String(courseId) });
    revalidatePath("/courses");
    revalidatePath("/learn");
  } catch (error: any) {
    throw new Error(error.message || "Failed to update active course");
  }
};
