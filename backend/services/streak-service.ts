// "use server" removed to allow object exports (StreakService)
// This file is used by Server Actions but is not an Action itself.

import { ref, get, update } from "firebase/database";
import { database } from "@/lib/firebase";
import { UserProgress } from "@/types";

/**
 * Streak Service - Handles daily streak tracking and updates
 */
export const StreakService = {
    /**
     * Get today's date in YYYY-MM-DD format (UTC)
     */
    getTodayDate(): string {
        const now = new Date();
        return now.toISOString().split('T')[0];
    },

    /**
     * Get yesterday's date in YYYY-MM-DD format (UTC)
     */
    getYesterdayDate(): string {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        return yesterday.toISOString().split('T')[0];
    },

    /**
     * Check if user has activity today
     */
    async hasActivityToday(userId: string): Promise<boolean> {
        const userProgressRef = ref(database, `userProgress/${userId}`);
        const snapshot = await get(userProgressRef);

        if (!snapshot.exists()) return false;

        const progress = snapshot.val() as UserProgress;
        const today = this.getTodayDate();

        return progress.lastActivityDate === today;
    },

    /**
     * Update streak when user completes an activity
     */
    async updateStreak(userId: string): Promise<{ currentStreak: number; longestStreak: number; isNewRecord: boolean }> {
        console.log(`[StreakService] Updating streak for user ${userId}`);

        const userProgressRef = ref(database, `userProgress/${userId}`);
        const snapshot = await get(userProgressRef);

        if (!snapshot.exists()) {
            throw new Error("User progress not found");
        }

        const progress = snapshot.val() as UserProgress;
        const today = this.getTodayDate();
        const yesterday = this.getYesterdayDate();

        // If already updated today, don't update again
        if (progress.lastActivityDate === today) {
            console.log(`[StreakService] Already updated today`);
            return {
                currentStreak: progress.currentStreak || 0,
                longestStreak: progress.longestStreak || 0,
                isNewRecord: false,
            };
        }

        let newCurrentStreak = 1;
        let newLongestStreak = progress.longestStreak || 0;

        // Check if user maintained streak (did activity yesterday)
        if (progress.lastActivityDate === yesterday) {
            // Streak continues!
            newCurrentStreak = (progress.currentStreak || 0) + 1;
            console.log(`[StreakService] Streak continues! ${newCurrentStreak} days`);
        } else if (progress.lastActivityDate && progress.lastActivityDate < yesterday) {
            // Streak broken - reset to 1
            newCurrentStreak = 1;
            console.log(`[StreakService] Streak broken. Resetting to 1 day`);
        } else {
            // First activity ever
            newCurrentStreak = 1;
            console.log(`[StreakService] First activity! Starting streak`);
        }

        // Update longest streak if current is higher
        const isNewRecord = newCurrentStreak > newLongestStreak;
        if (isNewRecord) {
            newLongestStreak = newCurrentStreak;
            console.log(`[StreakService] New record! ${newLongestStreak} days`);
        }

        // Update streak history for heatmap
        const streakHistory = progress.streakHistory || {};
        streakHistory[today] = true;

        // Prepare updates
        const updates: any = {
            [`userProgress/${userId}/currentStreak`]: newCurrentStreak,
            [`userProgress/${userId}/longestStreak`]: newLongestStreak,
            [`userProgress/${userId}/lastActivityDate`]: today,
            [`userProgress/${userId}/streakHistory`]: streakHistory,

            // Sync to users path
            [`users/${userId}/currentStreak`]: newCurrentStreak,
            [`users/${userId}/longestStreak`]: newLongestStreak,
            [`users/${userId}/lastActivityDate`]: today,
            [`users/${userId}/streakHistory`]: streakHistory,
        };

        await update(ref(database), updates);

        console.log(`[StreakService] Streak updated successfully!`, {
            currentStreak: newCurrentStreak,
            longestStreak: newLongestStreak,
            isNewRecord,
        });

        return {
            currentStreak: newCurrentStreak,
            longestStreak: newLongestStreak,
            isNewRecord,
        };
    },

    /**
     * Check and fix broken streaks (call this on app load)
     */
    async checkStreakStatus(userId: string): Promise<{ streakBroken: boolean; currentStreak: number }> {
        const userProgressRef = ref(database, `userProgress/${userId}`);
        const snapshot = await get(userProgressRef);

        if (!snapshot.exists()) {
            return { streakBroken: false, currentStreak: 0 };
        }

        const progress = snapshot.val() as UserProgress;
        const today = this.getTodayDate();
        const yesterday = this.getYesterdayDate();

        // If last activity was before yesterday, streak is broken
        if (progress.lastActivityDate && progress.lastActivityDate < yesterday) {
            // Reset current streak to 0
            const updates: any = {
                [`userProgress/${userId}/currentStreak`]: 0,
                [`users/${userId}/currentStreak`]: 0,
            };

            await update(ref(database), updates);

            console.log(`[StreakService] Streak broken for user ${userId}`);
            return { streakBroken: true, currentStreak: 0 };
        }

        return { streakBroken: false, currentStreak: progress.currentStreak || 0 };
    },

    /**
     * Get streak statistics
     */
    async getStreakStats(userId: string): Promise<{
        currentStreak: number;
        longestStreak: number;
        totalActiveDays: number;
        lastActivityDate?: string;
        streakHistory: Record<string, boolean>;
    }> {
        const userProgressRef = ref(database, `userProgress/${userId}`);
        const snapshot = await get(userProgressRef);

        if (!snapshot.exists()) {
            return {
                currentStreak: 0,
                longestStreak: 0,
                totalActiveDays: 0,
                streakHistory: {},
            };
        }

        const progress = snapshot.val() as UserProgress;
        const streakHistory = progress.streakHistory || {};
        const totalActiveDays = Object.keys(streakHistory).length;

        return {
            currentStreak: progress.currentStreak || 0,
            longestStreak: progress.longestStreak || 0,
            totalActiveDays,
            lastActivityDate: progress.lastActivityDate,
            streakHistory,
        };
    },
};
