"use server";

import { revalidatePath } from "next/cache";
import { QuestService, ShopService } from "@/services/quest-service";

/**
 * Claim a daily or weekly quest reward
 */
export const claimQuestReward = async (userId: string, questId: string) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        const result = await QuestService.claimQuest(userId, questId);

        revalidatePath("/quests");
        revalidatePath("/learn");
        revalidatePath("/store");

        return result;
    } catch (error: any) {
        throw new Error(error.message || "Failed to claim quest");
    }
};

/**
 * Update quest progress (called after lesson completion, etc.)
 */
export const updateQuestProgress = async (
    userId: string,
    questType: "DAILY" | "WEEKLY",
    category: string,
    increment: number = 1
) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        await QuestService.updateQuestProgress(userId, questType, category, increment);

        revalidatePath("/quests");
        revalidatePath("/learn");
    } catch (error: any) {
        console.error("Failed to update quest progress:", error);
        // Don't throw - quest updates shouldn't block main actions
    }
};

/**
 * Convert XP to Coins (25 XP = 10 coins)
 */
export const convertXPToCoins = async (userId: string, xpAmount: number) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        const result = await ShopService.convertXPToCoins(userId, xpAmount);

        revalidatePath("/store");
        revalidatePath("/learn");
        revalidatePath("/quests");

        return result;
    } catch (error: any) {
        throw new Error(error.message || "Failed to convert XP");
    }
};

/**
 * Buy hearts with coins (10 coins = 1 heart)
 */
export const buyHeartsWithCoins = async (userId: string, heartCount: number) => {
    if (!userId) throw new Error("Unauthorized");

    try {
        const result = await ShopService.buyHearts(userId, heartCount);

        revalidatePath("/store");
        revalidatePath("/learn");
        revalidatePath("/quests");

        return result;
    } catch (error: any) {
        throw new Error(error.message || "Failed to buy hearts");
    }
};
