// "use server" removed to allow object exports (QuestService)

import { ref, get, update } from "firebase/database";
import { database } from "@/lib/firebase";
import { UserProgress } from "@/types";
import { DAILY_QUESTS, WEEKLY_QUESTS, SHOP_RATES, Quest } from "@/constants";

/**
 * Quest Service - Handles daily/weekly quest logic and rewards
 */
export const QuestService = {
    /**
     * Check if daily quests need to be reset
     */
    shouldResetDaily(lastReset?: string): boolean {
        if (!lastReset) return true;

        const lastResetDate = new Date(lastReset);
        const now = new Date();

        // Reset if it's a new day (UTC)
        return lastResetDate.toDateString() !== now.toDateString();
    },

    /**
     * Check if weekly quests need to be reset (Monday)
     */
    shouldResetWeekly(lastReset?: string): boolean {
        if (!lastReset) return true;

        const lastResetDate = new Date(lastReset);
        const now = new Date();

        // Get Monday of current week
        const currentMonday = new Date(now);
        currentMonday.setDate(now.getDate() - now.getDay() + 1);
        currentMonday.setHours(0, 0, 0, 0);

        return lastResetDate < currentMonday;
    },

    /**
     * Reset daily quest progress
     */
    async resetDailyQuests(userId: string) {
        const updates: any = {
            [`userProgress/${userId}/dailyQuestProgress`]: {},
            [`userProgress/${userId}/claimedDailyQuests`]: [],
            [`userProgress/${userId}/lastDailyReset`]: new Date().toISOString(),
            [`userProgress/${userId}/dailyXP`]: 0,
            [`userProgress/${userId}/dailyLessons`]: 0,

            [`users/${userId}/dailyQuestProgress`]: {},
            [`users/${userId}/claimedDailyQuests`]: [],
            [`users/${userId}/lastDailyReset`]: new Date().toISOString(),
            [`users/${userId}/dailyXP`]: 0,
            [`users/${userId}/dailyLessons`]: 0,
        };

        await update(ref(database), updates);
    },

    /**
     * Reset weekly quest progress
     */
    async resetWeeklyQuests(userId: string) {
        const updates: any = {
            [`userProgress/${userId}/weeklyQuestProgress`]: {},
            [`userProgress/${userId}/claimedWeeklyQuests`]: [],
            [`userProgress/${userId}/lastWeeklyReset`]: new Date().toISOString(),
            [`userProgress/${userId}/weeklyXP`]: 0,
            [`userProgress/${userId}/weeklyLessons`]: 0,

            [`users/${userId}/weeklyQuestProgress`]: {},
            [`users/${userId}/claimedWeeklyQuests`]: [],
            [`users/${userId}/lastWeeklyReset`]: new Date().toISOString(),
            [`users/${userId}/weeklyXP`]: 0,
            [`users/${userId}/weeklyLessons`]: 0,
        };

        await update(ref(database), updates);
    },

    /**
     * Update quest progress
     */
    async updateQuestProgress(
        userId: string,
        questType: "DAILY" | "WEEKLY",
        category: string,
        increment: number = 1
    ) {
        const userProgressRef = ref(database, `userProgress/${userId}`);
        const snapshot = await get(userProgressRef);

        if (!snapshot.exists()) return;

        const progress = snapshot.val() as UserProgress;

        // Check if reset is needed
        if (questType === "DAILY" && this.shouldResetDaily(progress.lastDailyReset)) {
            await this.resetDailyQuests(userId);
        }

        if (questType === "WEEKLY" && this.shouldResetWeekly(progress.lastWeeklyReset)) {
            await this.resetWeeklyQuests(userId);
        }

        // Get relevant quests
        const quests = questType === "DAILY" ? DAILY_QUESTS : WEEKLY_QUESTS;
        const progressField = questType === "DAILY" ? "dailyQuestProgress" : "weeklyQuestProgress";
        const currentProgress = progress[progressField] || {};

        // Update progress for matching quests
        const updates: any = {};
        quests
            .filter(q => q.category === category)
            .forEach(quest => {
                const current = currentProgress[quest.id] || 0;
                const newProgress = Math.min(current + increment, quest.requirement);
                updates[`userProgress/${userId}/${progressField}/${quest.id}`] = newProgress;
                updates[`users/${userId}/${progressField}/${quest.id}`] = newProgress;
            });

        await update(ref(database), updates);
    },

    /**
     * Claim quest reward
     */
    async claimQuest(userId: string, questId: string): Promise<{ xpReward: number }> {
        const userProgressRef = ref(database, `userProgress/${userId}`);
        const snapshot = await get(userProgressRef);

        if (!snapshot.exists()) throw new Error("User progress not found");

        const progress = snapshot.val() as UserProgress;

        // Find the quest
        const quest = [...DAILY_QUESTS, ...WEEKLY_QUESTS].find(q => q.id === questId);
        if (!quest) throw new Error("Quest not found");

        // Check if already claimed
        const claimedField = quest.type === "DAILY" ? "claimedDailyQuests" : "claimedWeeklyQuests";
        const claimed = progress[claimedField] || [];

        if (claimed.includes(questId)) {
            throw new Error("Quest already claimed");
        }

        // Check if quest is completed
        const progressField = quest.type === "DAILY" ? "dailyQuestProgress" : "weeklyQuestProgress";
        const questProgress = progress[progressField] || {};
        const currentProgress = questProgress[questId] || 0;

        if (currentProgress < quest.requirement) {
            throw new Error(`Quest not completed. Progress: ${currentProgress}/${quest.requirement}`);
        }

        // Award XP
        const newPoints = Number(progress.points || 0) + quest.xpReward;

        // Update claimed quests
        const updates: any = {
            [`userProgress/${userId}/${claimedField}`]: [...claimed, questId],
            [`userProgress/${userId}/points`]: newPoints,

            [`users/${userId}/${claimedField}`]: [...claimed, questId],
            [`users/${userId}/points`]: newPoints,
        };

        await update(ref(database), updates);

        return { xpReward: quest.xpReward };
    },
};

/**
 * Shop Service - Handles XP to Coins and Coins to Hearts conversion
 */
export const ShopService = {
    /**
     * Convert XP to Coins (25 XP = 10 coins)
     */
    async convertXPToCoins(userId: string, xpAmount: number): Promise<{ coinsEarned: number }> {
        if (xpAmount < SHOP_RATES.XP_TO_COINS) {
            throw new Error(`Minimum ${SHOP_RATES.XP_TO_COINS} XP required`);
        }

        const userProgressRef = ref(database, `userProgress/${userId}`);
        const snapshot = await get(userProgressRef);

        if (!snapshot.exists()) throw new Error("User progress not found");

        const progress = snapshot.val() as UserProgress;
        const currentPoints = Number(progress.points || 0);

        if (currentPoints < xpAmount) {
            throw new Error(`Insufficient XP. You have ${currentPoints} XP but need ${xpAmount} XP`);
        }

        // Calculate coins (25 XP = 10 coins)
        const coinsEarned = Math.floor(xpAmount / SHOP_RATES.XP_TO_COINS) * SHOP_RATES.COINS_PER_25_XP;

        const updates: any = {
            [`userProgress/${userId}/points`]: currentPoints - xpAmount,
            [`userProgress/${userId}/coins`]: Number(progress.coins || 0) + coinsEarned,

            [`users/${userId}/points`]: currentPoints - xpAmount,
            [`users/${userId}/coins`]: Number(progress.coins || 0) + coinsEarned,
        };

        await update(ref(database), updates);

        return { coinsEarned };
    },

    /**
     * Buy hearts with coins (10 coins = 1 heart)
     */
    async buyHearts(userId: string, heartCount: number): Promise<{ heartsGained: number }> {
        const costInCoins = heartCount * SHOP_RATES.COINS_TO_HEARTS;

        const userProgressRef = ref(database, `userProgress/${userId}`);
        const snapshot = await get(userProgressRef);

        if (!snapshot.exists()) throw new Error("User progress not found");

        const progress = snapshot.val() as UserProgress;
        const currentCoins = Number(progress.coins || 0);
        const currentHearts = Number(progress.hearts || 0);

        if (currentCoins < costInCoins) {
            throw new Error(`Insufficient coins. You have ${currentCoins} coins but need ${costInCoins} coins`);
        }

        const newHearts = currentHearts + heartCount;

        const updates: any = {
            [`userProgress/${userId}/coins`]: currentCoins - costInCoins,
            [`userProgress/${userId}/hearts`]: newHearts,

            [`users/${userId}/coins`]: currentCoins - costInCoins,
            [`users/${userId}/hearts`]: newHearts,
        };

        await update(ref(database), updates);

        return { heartsGained: heartCount };
    },
};
