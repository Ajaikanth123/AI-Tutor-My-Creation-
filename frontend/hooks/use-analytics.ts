"use client";

import { useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { 
  trackLessonStarted, 
  trackLessonCompleted, 
  trackQuestCompleted,
  trackXpEarned,
  trackHeartEarned,
  trackCourseSelected,
  trackChallengeCompleted,
  trackChallengeFailed,
  trackShopPurchase,
  trackHeartsRefilled,
  setAnalyticsUserId,
  setAnalyticsUserProperties
} from '@/lib/analytics';

export const useAnalytics = () => {
  const { user } = useAuth();

  // Set user tracking when user changes
  useEffect(() => {
    if (user) {
      setAnalyticsUserId(user.uid);
      setAnalyticsUserProperties({
        user_id: user.uid,
        email: user.email,
        display_name: user.displayName,
        email_verified: user.emailVerified,
      });
    }
  }, [user]);

  return {
    trackLessonStarted,
    trackLessonCompleted,
    trackQuestCompleted,
    trackXpEarned,
    trackHeartEarned,
    trackCourseSelected,
    trackChallengeCompleted,
    trackChallengeFailed,
    trackShopPurchase,
    trackHeartsRefilled,
  };
};