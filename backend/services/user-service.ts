
import { ref, get, set, update } from "firebase/database";
import { database } from "@/lib/firebase";
import { UserProgress, Quest } from "@/types";
import { QUESTS, MAX_HEARTS, GAME_CONFIG } from "@/constants";

/**
 * BACKEND SERVICE: UserProgressService
 * Handles all business logic for user rewards, hearts, and progression.
 */
export const UserProgressService = {
    /**
     * Fetches a user's progress and ensures arrays are sanitized
     * Also handles heart recovery logic
     */
    async getUserProgress(userId: string): Promise<UserProgress | null> {
        const userProgressRef = ref(database, `userProgress/${userId}`);
        const snapshot = await get(userProgressRef);

        const ensureArray = (val: any) => {
            if (!val) return [];
            if (Array.isArray(val)) return val;
            return Object.values(val);
        };

        const HEARTS_RECOVERY_TIME_MS = 60 * 60 * 1000; // 1 hour

        if (snapshot.exists()) {
            const data = snapshot.val();
            let hearts = Number(data.hearts);
            if (isNaN(hearts)) hearts = 5; // Initial default only if completely missing

            let heartsLastUpdatedAt = data.heartsLastUpdatedAt;
            let needsUpdate = false;

            // Heart Recovery Logic
            if (hearts < MAX_HEARTS && heartsLastUpdatedAt) {
                const lastUpdate = new Date(heartsLastUpdatedAt).getTime();
                const now = Date.now();
                const elapsed = now - lastUpdate;
                const recovered = Math.floor(elapsed / HEARTS_RECOVERY_TIME_MS);

                if (recovered > 0) {
                    hearts = Math.min(MAX_HEARTS, hearts + recovered);
                    if (hearts === MAX_HEARTS) {
                        heartsLastUpdatedAt = null;
                    } else {
                        // Advance timestamp by the number of hearts recovered
                        heartsLastUpdatedAt = new Date(lastUpdate + (recovered * HEARTS_RECOVERY_TIME_MS)).toISOString();
                    }
                    needsUpdate = true;
                }
            } else if (hearts < MAX_HEARTS && !heartsLastUpdatedAt) {
                // If hearts are low but no timestamp, set it now to start recovery
                heartsLastUpdatedAt = new Date().toISOString();
                needsUpdate = true;
            } else if (hearts >= MAX_HEARTS && heartsLastUpdatedAt) {
                // If hearts are full but timestamp exists, clear it
                heartsLastUpdatedAt = null;
                needsUpdate = true;
            }

            // Fetch house from users path if not in userProgress
            let house = data.house;
            if (!house) {
                const userRef = ref(database, `users/${userId}/house`);
                const houseSnapshot = await get(userRef);
                if (houseSnapshot.exists()) {
                    house = houseSnapshot.val();
                }
            }

            const progress = {
                ...data,
                house: house || null,
                hearts: hearts,
                heartsLastUpdatedAt: heartsLastUpdatedAt,
                points: Number(data.points) || 0,
                coins: Number(data.coins) || 0,
                hints: Number(data.hints) || 0,
                retryPasses: Number(data.retryPasses) || 0,
                claimedQuests: ensureArray(data.claimedQuests),
            } as UserProgress;

            if (needsUpdate) {
                await this.updateSync(userId, {
                    hearts: progress.hearts,
                    heartsLastUpdatedAt: progress.heartsLastUpdatedAt || null
                });
            }

            return progress;
        }

        // Fallback to checking the /users path
        const userRef = ref(database, `users/${userId}`);
        const userSnapshot = await get(userRef);
        if (userSnapshot.exists()) {
            const userData = userSnapshot.val();
            const hearts = Number(userData.hearts) ?? 5;
            const progress: UserProgress = {
                userId,
                userName: userData.displayName || "User",
                userImageSrc: userData.photoURL || "",
                house: userData.house || null,
                hearts: hearts,
                heartsLastUpdatedAt: hearts < MAX_HEARTS ? new Date().toISOString() : null,
                points: Number(userData.points) || 0,
                coins: Number(userData.coins) || 0,
                hints: Number(userData.hints) || 0,
                retryPasses: Number(userData.retryPasses) || 0,
                claimedQuests: ensureArray(userData.claimedQuests),
                activeCourseId: userData.activeCourse ? String(userData.activeCourse) : null,
                currentStreak: 0,
                longestStreak: 0,
            };
            await set(userProgressRef, progress);
            return progress;
        }

        return null;
    },


    /**
     * Pure Business Logic: Claiming a Reward
     */
    async claimQuestReward(userId: string, questTitle: string) {
        console.log(`[claimQuestReward] Starting for user ${userId}, quest: ${questTitle}`);

        const progress = await this.getUserProgress(userId);
        if (!progress) throw new Error("Progress not found");

        console.log(`[claimQuestReward] Current progress:`, {
            points: progress.points,
            coins: progress.coins,
            claimedQuests: progress.claimedQuests
        });

        const quest = QUESTS.find((q: any) => q.title === questTitle);
        if (!quest) throw new Error("Quest configuration not found");

        // Robust number conversion with validation
        const currentPoints = Number(progress.points);
        const currentCoins = Number(progress.coins);

        // Validate that we have valid numbers
        if (isNaN(currentPoints)) {
            console.error(`[claimQuestReward] Invalid points value:`, progress.points);
            throw new Error("Invalid points value in user progress");
        }

        if (isNaN(currentCoins)) {
            console.error(`[claimQuestReward] Invalid coins value:`, progress.coins);
            throw new Error("Invalid coins value in user progress");
        }

        console.log(`[claimQuestReward] Validated numbers - Points: ${currentPoints}, Coins: ${currentCoins}`);

        if (currentPoints < quest.value) {
            throw new Error(`Quest milestone not reached. You have ${currentPoints} XP but need ${quest.value} XP.`);
        }

        if (progress.claimedQuests.includes(questTitle)) {
            throw new Error("Already claimed");
        }

        const newCoins = currentCoins + quest.coinReward;

        // Final validation before update
        if (isNaN(newCoins)) {
            console.error(`[claimQuestReward] Calculation produced NaN:`, {
                currentCoins,
                questReward: quest.coinReward,
                result: newCoins
            });
            throw new Error("Failed to calculate new coin value");
        }

        const updates = {
            coins: newCoins,
            claimedQuests: [...progress.claimedQuests, questTitle],
        };

        console.log(`[claimQuestReward] Updating with:`, updates);

        await this.updateSync(userId, updates);

        console.log(`[claimQuestReward] Success! New coins: ${newCoins}`);
        return updates;
    },

    /**
     * Pure Business Logic: Refilling Hearts
     */
    async refillHearts(userId: string) {
        console.log(`[refillHearts] Starting for user ${userId}`);

        const progress = await this.getUserProgress(userId);
        if (!progress) throw new Error("Progress not found");

        const currentHearts = Number(progress.hearts);
        const currentCoins = Number(progress.coins);

        if (isNaN(currentHearts) || isNaN(currentCoins)) {
            throw new Error("Invalid resource values");
        }

        if (currentHearts >= MAX_HEARTS) {
            throw new Error("Hearts already full");
        }

        const heartsToRefill = MAX_HEARTS - currentHearts;
        const cost = heartsToRefill * GAME_CONFIG.hearts.costPerHeart;

        console.log(`[refillHearts] Needs ${heartsToRefill} hearts. Cost: ${cost}. Current Coins: ${currentCoins}`);

        if (currentCoins < cost) {
            throw new Error(`Insufficient coins. Need ${cost}, have ${currentCoins}`);
        }

        const updates = {
            hearts: MAX_HEARTS,
            coins: currentCoins - cost,
            heartsLastUpdatedAt: null, // Clear timer when full
        };

        console.log(`[refillHearts] Updating with:`, updates);

        await this.updateSync(userId, updates);
        return updates;
    },

    async buyHint(userId: string) {
        const progress = await this.getUserProgress(userId);
        if (!progress) throw new Error("Progress not found");

        const cost = GAME_CONFIG.store.hint.cost;
        if (progress.coins < cost) throw new Error("Insufficient coins");

        const updates = {
            coins: progress.coins - cost,
            hints: (progress.hints || 0) + 1,
        };

        await this.updateSync(userId, updates);
        return updates;
    },

    async buyRetryPass(userId: string) {
        const progress = await this.getUserProgress(userId);
        if (!progress) throw new Error("Progress not found");

        const cost = GAME_CONFIG.store.retryPass.cost;
        if (progress.coins < cost) throw new Error("Insufficient coins");

        const updates = {
            coins: progress.coins - cost,
            retryPasses: (progress.retryPasses || 0) + 1,
        };

        await this.updateSync(userId, updates);
        return updates;
    },

    async useHint(userId: string) {
        const progress = await this.getUserProgress(userId);
        if (!progress) throw new Error("Progress not found");

        if ((progress.hints || 0) <= 0) throw new Error("No hints available");

        const updates = {
            hints: (progress.hints || 0) - 1,
        };

        await this.updateSync(userId, updates);
        return updates;
    },

    async useRetryPass(userId: string) {
        const progress = await this.getUserProgress(userId);
        if (!progress) throw new Error("Progress not found");

        if ((progress.retryPasses || 0) <= 0) throw new Error("No retry passes available");

        const updates = {
            retryPasses: (progress.retryPasses || 0) - 1,
            hearts: MAX_HEARTS, // Free refill
            heartsLastUpdatedAt: null, // Clear timer
        };

        await this.updateSync(userId, updates);
        return updates;
    },

    async reduceHeart(userId: string) {
        const progress = await this.getUserProgress(userId);
        if (!progress) throw new Error("Progress not found");

        const currentHearts = Number(progress.hearts) || 0;
        if (currentHearts <= 0) return; // Already empty

        const newHearts = Math.max(0, currentHearts - 1);
        const updates: any = {
            hearts: newHearts,
        };

        // Start timer if hearts are now below max and timer hasn't started
        if (newHearts < MAX_HEARTS && !progress.heartsLastUpdatedAt) {
            updates.heartsLastUpdatedAt = new Date().toISOString();
        }

        await this.updateSync(userId, updates);
        return updates;
    },


    /**
     * Utility: Keeps userProgress and users paths in sync
     */
    async updateSync(userId: string, data: Partial<UserProgress>) {
        const updates: any = {};

        // Helper to convert undefined to null for Firebase compatibility
        const sanitize = (val: any) => val === undefined ? null : val;

        // Path 1: userProgress
        Object.keys(data).forEach(key => {
            updates[`userProgress/${userId}/${key}`] = sanitize((data as any)[key]);
        });

        // Path 2: users (Syncing schema differences)
        Object.keys(data).forEach(key => {
            let usersKey = key;
            if (key === "activeCourseId") usersKey = "activeCourse";
            if (key === "userName") usersKey = "displayName";
            if (key === "userImageSrc") usersKey = "photoURL";
            updates[`users/${userId}/${usersKey}`] = sanitize((data as any)[key]);
        });

        await update(ref(database), updates);
    }
};
