"use client";

import { useState, useEffect } from "react";
import { ref, get } from "firebase/database";

import { database } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";

interface LeaderboardUser {
  userId: string;
  userName: string;
  userImageSrc: string;
  points: number;
  email?: string;
}

export const useLeaderboard = () => {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentUserRank, setCurrentUserRank] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      // If there's no user, there's no active listener to unsubscribe from.
      // The original code correctly handles this by not setting up a listener.
      // The `unsubscribe()` call here would be undefined as `get()` doesn't return one.
      // Keeping the original cleanup for `get()` which doesn't require it.
      return;
    }

    const usersRef = ref(database, 'users');

    // Use get() for a one-time fetch instead of onValue() listener to save connections
    get(usersRef).then((snapshot) => {
      try {
        if (snapshot.exists()) {
          const usersData = snapshot.val();
          const usersList: LeaderboardUser[] = [];

          // Convert Firebase data to leaderboard format
          Object.keys(usersData).forEach((userId) => {
            const userData = usersData[userId];
            usersList.push({
              userId,
              userName: userData.displayName || userData.email?.split('@')[0] || 'Anonymous User',
              userImageSrc: userData.photoURL || '',
              points: userData.points || 0,
              email: userData.email || '',
            });
          });

          // Sort by points (highest first) and take top 10
          const sortedUsers = usersList
            .sort((a, b) => b.points - a.points)
            .slice(0, 10);

          setLeaderboard(sortedUsers);

          // Find current user's rank
          const userRank = usersList
            .sort((a, b) => b.points - a.points)
            .findIndex(u => u.userId === user.uid) + 1;

          setCurrentUserRank(userRank > 0 ? userRank : null);
        } else {
          // No users in database yet, add current user
          setLeaderboard([{
            userId: user.uid,
            userName: user.displayName || user.email?.split('@')[0] || 'You',
            userImageSrc: user.photoURL || '',
            points: 0,
          }]);
          setCurrentUserRank(1);
        }
      } catch (error) {
        console.error("Error processing leaderboard data:", error);
        setLeaderboard([]);
      }
      setLoading(false);
    }).catch((error) => {
      console.error("Error fetching leaderboard:", error);
      setLoading(false);
    });

    return () => {
      // Cleanup if needed (though get() doesn't need cleanup)
    };

  }, [user]);

  return {
    leaderboard,
    loading,
    currentUserRank,
  };
};