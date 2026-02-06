"use client";

import { useState, useEffect } from "react";
import { ref, set, get, onValue, off } from "firebase/database";
import { database } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import type { UserProgress } from "@/types";

export const useUserProgress = () => {
  const { user } = useAuth();
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe: (() => void) | null = null;

    const setupListener = () => {
      if (!user) return;
      const userRef = ref(database, `users/${user.uid}`);

      unsubscribe = onValue(userRef, (snapshot) => {
        if (snapshot.exists()) {
          const userData = snapshot.val();

          const points = Number(userData.points) || 0;
          const coins = Number(userData.coins) || 0;
          let hearts = Number(userData.hearts);
          if (isNaN(hearts)) hearts = 5;
          const heartsLastUpdatedAt = userData.heartsLastUpdatedAt;

          const hints = Number(userData.hints) || 0;
          const retryPasses = Number(userData.retryPasses) || 0;

          const progress: UserProgress = {
            userId: user.uid,
            activeCourseId: userData.activeCourse || undefined,
            hearts: hearts,
            heartsLastUpdatedAt: heartsLastUpdatedAt,
            points: points,
            coins: coins,
            hints: hints,
            retryPasses: retryPasses,
            userName: userData.displayName || user.displayName || user.email?.split('@')[0] || "User",
            userImageSrc: userData.photoURL || user.photoURL || "",
            claimedQuests: userData.claimedQuests || [],
            dailyQuestProgress: userData.dailyQuestProgress || {},
            weeklyQuestProgress: userData.weeklyQuestProgress || {},
            claimedDailyQuests: userData.claimedDailyQuests || [],
            claimedWeeklyQuests: userData.claimedWeeklyQuests || [],
            lastDailyReset: userData.lastDailyReset,
            lastWeeklyReset: userData.lastWeeklyReset,
            currentStreak: userData.currentStreak || 0,
            longestStreak: userData.longestStreak || 0,
            lastActivityDate: userData.lastActivityDate,
            streakHistory: userData.streakHistory || {},
            dailyXP: userData.dailyXP || 0,
            dailyLessons: userData.dailyLessons || 0,
            weeklyXP: userData.weeklyXP || 0,
            weeklyLessons: userData.weeklyLessons || 0,
          };

          // Client-side heart recovery calculation for immediate display
          if (hearts < 5 && heartsLastUpdatedAt) {
            const lastUpdate = new Date(heartsLastUpdatedAt).getTime();
            const now = Date.now();
            const elapsed = now - lastUpdate;
            const recovered = Math.floor(elapsed / (60 * 60 * 1000)); // 1 hour

            if (recovered > 0) {
              progress.hearts = Math.min(5, hearts + recovered);
            }
          }

          setUserProgress(progress);
        } else {
          // Create new user progress if doesn't exist
          const newProgress: UserProgress = {
            userId: user.uid,
            activeCourseId: undefined,
            hearts: 5,
            points: 0,
            coins: 0,
            hints: 3,
            retryPasses: 0,
            userName: user.displayName || user.email?.split('@')[0] || "User",
            userImageSrc: user.photoURL || "",
            claimedQuests: [],
            currentStreak: 0,
            longestStreak: 0,
          };

          // Save to Firebase
          set(userRef, {
            uid: user.uid,
            email: user.email || "",
            displayName: newProgress.userName,
            photoURL: newProgress.userImageSrc,
            hearts: newProgress.hearts,
            points: newProgress.points,
            coins: newProgress.coins,
            hints: newProgress.hints,
            retryPasses: newProgress.retryPasses,
            activeCourse: newProgress.activeCourseId,
            createdAt: new Date().toISOString(),
          });

          setUserProgress(newProgress);
        }
        setLoading(false);
      });


    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        if (!unsubscribe) setupListener();
      } else {
        if (unsubscribe) {
          unsubscribe();
          unsubscribe = null;
        }
      }
    };

    if (user) {
      if (document.visibilityState === 'visible') {
        setupListener();
      } else {
        // Even if hidden, we should set loading to false if we aren't fetching yet
        // or just let it fetch anyway for the initial load
        setupListener();
      }
      document.addEventListener('visibilitychange', handleVisibilityChange);
    } else {
      setUserProgress(null);
      setLoading(false);
    }

    return () => {
      if (unsubscribe) unsubscribe();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [user]);



  const updateUserProgress = async (updates: Partial<UserProgress>) => {
    if (userProgress && user) {
      // Direct update without recalculating hearts from XP
      let finalUpdates = { ...updates };

      const updated = { ...userProgress, ...finalUpdates };
      setUserProgress(updated);

      // Update Firebase
      const userRef = ref(database, `users/${user.uid}`);
      const updateData: any = {};

      if (finalUpdates.activeCourseId !== undefined) {
        updateData.activeCourse = finalUpdates.activeCourseId;
      }
      if (finalUpdates.hearts !== undefined) {
        updateData.hearts = finalUpdates.hearts;
      }
      if (finalUpdates.points !== undefined) {
        updateData.points = finalUpdates.points;
      }
      if (finalUpdates.coins !== undefined) {
        updateData.coins = finalUpdates.coins;
      }
      if (finalUpdates.hints !== undefined) {
        updateData.hints = finalUpdates.hints;
      }
      if (finalUpdates.retryPasses !== undefined) {
        updateData.retryPasses = finalUpdates.retryPasses;
      }
      if (finalUpdates.userName !== undefined) {
        updateData.displayName = finalUpdates.userName;
      }
      if (finalUpdates.userImageSrc !== undefined) {
        updateData.photoURL = finalUpdates.userImageSrc;
      }
      if (finalUpdates.claimedQuests !== undefined) {
        updateData.claimedQuests = finalUpdates.claimedQuests;
      }

      try {
        // Get current data and merge
        const snapshot = await get(userRef);
        const currentData = snapshot.val() || {};

        await set(userRef, {
          ...currentData,
          ...updateData,
        });
      } catch (error) {
        console.error("Error updating user progress:", error);
      }
    }
  };

  return {
    userProgress,
    loading,
    updateUserProgress,
  };
};