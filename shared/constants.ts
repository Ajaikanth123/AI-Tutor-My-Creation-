export const POINTS_TO_REFILL = 10;

// Max hearts available for a user
export const MAX_HEARTS = 5;

// XP rewards for lessons in a chapter (5 lessons per chapter)
export const LESSON_XP_REWARDS = [20, 50, 100, 250, 500];

// XP milestones (Quests) to gain hearts [Heart 1, Heart 2, Heart 3, Heart 4, Heart 5]
export const HEART_XP_THRESHOLDS = [20, 50, 100, 250, 500];

// Shop conversion rates
export const SHOP_RATES = {
  XP_TO_COINS: 25,      // 25 XP = 10 coins
  COINS_PER_25_XP: 10,
  COINS_TO_HEARTS: 10,  // 10 coins = 1 heart
  HEARTS_PER_10_COINS: 1,
  HEART_REFILL_COST: 50, // Legacy: 50 coins to refill all hearts
};

// Quest types
export type QuestType = "DAILY" | "WEEKLY";
export type QuestCategory = "LESSON" | "XP" | "STREAK" | "PRACTICE";

export interface Quest {
  id: string;
  type: QuestType;
  category: QuestCategory;
  title: string;
  description: string;
  requirement: number;
  xpReward: number;
  icon: string;
  resetTime?: string; // ISO timestamp for when quest resets
}

// Daily Quests - Reset every 24 hours
export const DAILY_QUESTS: Quest[] = [
  {
    id: "daily_lesson_1",
    type: "DAILY",
    category: "LESSON",
    title: "Complete 1 Lesson",
    description: "Finish any lesson to earn XP",
    requirement: 1,
    xpReward: 10,
    icon: "📚",
  },
  {
    id: "daily_lesson_3",
    type: "DAILY",
    category: "LESSON",
    title: "Complete 3 Lessons",
    description: "Finish 3 lessons from any topic",
    requirement: 3,
    xpReward: 30,
    icon: "🎯",
  },
  {
    id: "daily_xp_50",
    type: "DAILY",
    category: "XP",
    title: "Earn 50 XP",
    description: "Accumulate 50 XP today",
    requirement: 50,
    xpReward: 15,
    icon: "⭐",
  },
  {
    id: "daily_practice_5",
    type: "DAILY",
    category: "PRACTICE",
    title: "Practice 5 Challenges",
    description: "Complete 5 practice challenges",
    requirement: 5,
    xpReward: 20,
    icon: "💪",
  },
  {
    id: "daily_streak",
    type: "DAILY",
    category: "STREAK",
    title: "Maintain Your Streak",
    description: "Keep your learning streak alive",
    requirement: 1,
    xpReward: 25,
    icon: "🔥",
  },
];

// Weekly Quests - Reset every 7 days (Monday)
export const WEEKLY_QUESTS: Quest[] = [
  {
    id: "weekly_lesson_10",
    type: "WEEKLY",
    category: "LESSON",
    title: "Complete 10 Lessons",
    description: "Finish 10 lessons this week",
    requirement: 10,
    xpReward: 100,
    icon: "📖",
  },
  {
    id: "weekly_lesson_25",
    type: "WEEKLY",
    category: "LESSON",
    title: "Complete 25 Lessons",
    description: "Finish 25 lessons this week",
    requirement: 25,
    xpReward: 250,
    icon: "🏆",
  },
  {
    id: "weekly_xp_500",
    type: "WEEKLY",
    category: "XP",
    title: "Earn 500 XP",
    description: "Accumulate 500 XP this week",
    requirement: 500,
    xpReward: 150,
    icon: "💎",
  },
  {
    id: "weekly_xp_1000",
    type: "WEEKLY",
    category: "XP",
    title: "Earn 1000 XP",
    description: "Accumulate 1000 XP this week",
    requirement: 1000,
    xpReward: 300,
    icon: "👑",
  },
  {
    id: "weekly_practice_20",
    type: "WEEKLY",
    category: "PRACTICE",
    title: "Practice 20 Challenges",
    description: "Complete 20 practice challenges this week",
    requirement: 20,
    xpReward: 80,
    icon: "🎓",
  },
  {
    id: "weekly_streak_7",
    type: "WEEKLY",
    category: "STREAK",
    title: "7-Day Streak",
    description: "Maintain a 7-day learning streak",
    requirement: 7,
    xpReward: 200,
    icon: "🔥",
  },
];

// Legacy quests (kept for backward compatibility)
export const QUESTS = [
  {
    title: "Earn 20 XP",
    value: 20,
    coinReward: 10,
  },
  {
    title: "Earn 50 XP",
    value: 50,
    coinReward: 20,
  },
  {
    title: "Earn 100 XP",
    value: 100,
    coinReward: 50,
  },
  {
    title: "Earn 250 XP",
    value: 250,
    coinReward: 100,
  },
  {
    title: "Earn 500 XP",
    value: 500,
    coinReward: 200,
  },
];

export const GAME_CONFIG = {
  hearts: {
    max: 5,
    costPerHeart: 20,
  },
  store: {
    hint: { cost: 10 },
    retryPass: { cost: 30 },
  },
};
