"use server";

import { revalidatePath } from "next/cache";
import { StreakService } from "@/services/streak-service";

/**
 * Update user's streak (call after lesson completion or any activity)
 */
export const updateUserStreak = async (userId: string) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        const result = await StreakService.updateStreak(userId);

        revalidatePath("/analytics");
        revalidatePath("/learn");
        revalidatePath("/quests");

        return result;
    } catch (error: any) {
        console.error("Failed to update streak:", error);
        throw new Error(error.message || "Failed to update streak");
    }
};

/**
 * Check streak status (call on app load)
 */
export const checkStreakStatus = async (userId: string) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        const result = await StreakService.checkStreakStatus(userId);

        if (result.streakBroken) {
            revalidatePath("/analytics");
            revalidatePath("/learn");
        }

        return result;
    } catch (error: any) {
        console.error("Failed to check streak status:", error);
        // Don't throw - this is a background check
        return { streakBroken: false, currentStreak: 0 };
    }
};

/**
 * Get streak statistics
 */
export const getStreakStats = async (userId: string) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        return await StreakService.getStreakStats(userId);
    } catch (error: any) {
        console.error("Failed to get streak stats:", error);
        return {
            currentStreak: 0,
            longestStreak: 0,
            totalActiveDays: 0,
            streakHistory: {},
        };
    }
};
