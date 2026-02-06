import { logEvent, setUserId, setUserProperties } from 'firebase/analytics';
import { analytics } from './firebase';

// Custom event types for the Duolingo clone
export type AnalyticsEvent = 
  | 'lesson_started'
  | 'lesson_completed' 
  | 'lesson_failed'
  | 'quest_completed'
  | 'heart_earned'
  | 'xp_earned'
  | 'course_selected'
  | 'sign_up'
  | 'sign_in'
  | 'challenge_completed'
  | 'challenge_failed'
  | 'shop_item_purchased'
  | 'hearts_refilled';

interface AnalyticsEventParams {
  lesson_id?: number;
  lesson_title?: string;
  course_id?: number;
  course_title?: string;
  xp_earned?: number;
  hearts_earned?: number;
  quest_name?: string;
  challenge_type?: string;
  completion_percentage?: number;
  total_xp?: number;
  total_hearts?: number;
  item_name?: string;
  item_cost?: number;
  auth_method?: string;
  [key: string]: any;
}

/**
 * Log a custom analytics event
 * @param eventName - The name of the event to track
 * @param parameters - Additional parameters for the event
 */
export const trackEvent = (eventName: AnalyticsEvent, parameters?: AnalyticsEventParams) => {
  if (analytics && typeof window !== 'undefined') {
    try {
      logEvent(analytics, eventName, parameters);
      console.log(`Analytics: ${eventName}`, parameters);
    } catch (error) {
      console.error('Analytics tracking error:', error);
    }
  }
};

/**
 * Set user ID for analytics tracking
 * @param userId - The user's unique identifier
 */
export const setAnalyticsUserId = (userId: string) => {
  if (analytics && typeof window !== 'undefined') {
    try {
      setUserId(analytics, userId);
      console.log('Analytics: User ID set', userId);
    } catch (error) {
      console.error('Analytics user ID error:', error);
    }
  }
};

/**
 * Set user properties for analytics
 * @param properties - User properties to track
 */
export const setAnalyticsUserProperties = (properties: { [key: string]: any }) => {
  if (analytics && typeof window !== 'undefined') {
    try {
      setUserProperties(analytics, properties);
      console.log('Analytics: User properties set', properties);
    } catch (error) {
      console.error('Analytics user properties error:', error);
    }
  }
};

// Predefined tracking functions for common events
export const trackLessonStarted = (lessonId: number | string, lessonTitle: string, courseId: number | string) => {
  trackEvent('lesson_started', {
    lesson_id: lessonId,
    lesson_title: lessonTitle,
    course_id: courseId,
  });
};

export const trackLessonCompleted = (
  lessonId: number | string, 
  lessonTitle: string, 
  xpEarned: number, 
  heartsEarned: number,
  completionPercentage: number
) => {
  trackEvent('lesson_completed', {
    lesson_id: lessonId,
    lesson_title: lessonTitle,
    xp_earned: xpEarned,
    hearts_earned: heartsEarned,
    completion_percentage: completionPercentage,
  });
};

export const trackQuestCompleted = (questName: string, xpThreshold: number, heartsEarned: number) => {
  trackEvent('quest_completed', {
    quest_name: questName,
    xp_threshold: xpThreshold,
    hearts_earned: heartsEarned,
  });
};

export const trackXpEarned = (xpAmount: number, totalXp: number, source: string) => {
  trackEvent('xp_earned', {
    xp_earned: xpAmount,
    total_xp: totalXp,
    source: source,
  });
};

export const trackHeartEarned = (heartsEarned: number, totalHearts: number, source: string) => {
  trackEvent('heart_earned', {
    hearts_earned: heartsEarned,
    total_hearts: totalHearts,
    source: source,
  });
};

export const trackCourseSelected = (courseId: number, courseTitle: string) => {
  trackEvent('course_selected', {
    course_id: courseId,
    course_title: courseTitle,
  });
};

export const trackUserSignUp = (method: string) => {
  trackEvent('sign_up', {
    auth_method: method,
  });
};

export const trackUserSignIn = (method: string) => {
  trackEvent('sign_in', {
    auth_method: method,
  });
};

export const trackChallengeCompleted = (challengeType: string, lessonId: number | string) => {
  trackEvent('challenge_completed', {
    challenge_type: challengeType,
    lesson_id: lessonId,
  });
};

export const trackChallengeFailed = (challengeType: string, lessonId: number | string) => {
  trackEvent('challenge_failed', {
    challenge_type: challengeType,
    lesson_id: lessonId,
  });
};

export const trackShopPurchase = (itemName: string, itemCost: number) => {
  trackEvent('shop_item_purchased', {
    item_name: itemName,
    item_cost: itemCost,
  });
};

export const trackHeartsRefilled = (cost: number, heartsGained: number) => {
  trackEvent('hearts_refilled', {
    item_cost: cost,
    hearts_gained: heartsGained,
  });
};