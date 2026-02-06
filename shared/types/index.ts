
export interface Course {
    id: string;
    title: string;
    imageSrc: string;
}

export interface Unit {
    id: string;
    title: string;
    description: string;
    courseId: string;
    order: number;
}

export interface Lesson {
    id: string;
    unitId: string;
    title: string;
    order: number;
}

export interface UserProgress {
    userId: string;
    userName: string;
    userImageSrc: string;
    activeCourseId?: string;
    house?: string;
    hearts: number;
    points: number;
    coins: number;
    hints: number;
    retryPasses: number;
    activeLessonId?: string;
    claimedQuests: string[];

    // New quest tracking
    dailyQuestProgress?: Record<string, number>; // questId -> progress count
    weeklyQuestProgress?: Record<string, number>;
    claimedDailyQuests?: string[]; // questIds claimed today
    claimedWeeklyQuests?: string[]; // questIds claimed this week
    lastDailyReset?: string; // ISO timestamp
    lastWeeklyReset?: string; // ISO timestamp

    // Streak tracking
    currentStreak: number;
    longestStreak: number;
    lastActivityDate?: string; // ISO date (YYYY-MM-DD)
    streakHistory?: Record<string, boolean>; // date -> completed (for heatmap)

    // Daily stats
    dailyXP?: number; // XP earned today
    dailyLessons?: number; // Lessons completed today
    weeklyXP?: number; // XP earned this week
    weeklyLessons?: number; // Lessons completed this week
    heartsLastUpdatedAt?: string | null; // ISO timestamp for heart recovery
}

export interface Quest {
    title: string;
    value: number;
    coinReward: number;
}

export interface DailyActivity {
    date: string; // YYYY-MM-DD
    xpEarned: number;
    lessonsCompleted: number;
    challengesCompleted: number;
    hasActivity: boolean;
}
