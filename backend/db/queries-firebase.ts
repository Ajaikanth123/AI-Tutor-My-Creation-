import { cache } from "react";
import { getUserId } from "@/lib/firebase-admin";
import {
  getUserProgress as getFirebaseUserProgress,
  getCourse,
  getUnitsByCourse,
  getLessonsByUnit,
  getChallengesByLesson,
  getChallengeOptions,
  getChallengeProgress,
  getLessonProgress,
  getUserSubscription as getFirebaseUserSubscription,
  getAllCourses,
  getUserLessonProgressList,
  getUserChallengeProgressList,
  getAllUsersData,
} from "@/lib/firebase-db";
import { UserProgressService } from "@/services/user-service";


import { HOUSES } from "./mock-data";

export const getUserProgress = cache(async () => {


  const userId = await getUserId();

  if (!userId) {
    return null;
  }

  const data = await UserProgressService.getUserProgress(userId);


  if (!data) {
    return null;
  }

  // Fetch active course if exists
  let activeCourse = null;
  if (data.activeCourseId) {
    activeCourse = await getCourse(data.activeCourseId);
  }

  return {
    ...data,
    activeCourse,
  };
});

export const getUnits = cache(async () => {
  const userProgress = await getUserProgress();

  if (!userProgress?.activeCourseId) {
    return [];
  }

  // Import bulk fetchers
  const {
    getAllLessons,
    getAllChallenges,
    getAllChallengeOptions,
    getUserLessonProgressList,
    getUserChallengeProgressList,
    getUnitsByCourse
  } = await import("@/lib/firebase-db");

  // Batch 1: Fetch EVERYTHING we need in parallel
  const [
    units,
    allLessons,
    allChallenges,
    allOptions,
    lessonProgressList,
    challengeProgressList
  ] = await Promise.all([
    getUnitsByCourse(userProgress.activeCourseId),
    getAllLessons(),
    getAllChallenges(),
    getAllChallengeOptions(),
    userProgress.userId ? getUserLessonProgressList(userProgress.userId) : Promise.resolve([]),
    userProgress.userId ? getUserChallengeProgressList(userProgress.userId) : Promise.resolve([])
  ]);

  // Batch 2: Reconstruct tree in-memory (No database calls here)
  const lessonProgressMap = new Map(lessonProgressList.map(p => [p.lessonId, p]));
  const challengeProgressMap = new Map((challengeProgressList || []).map(p => [p.challengeId, p]));

  // Group items for O(1) lookup
  const lessonsByUnit = new Map<string, any[]>();
  allLessons.forEach(l => {
    if (!lessonsByUnit.has(l.unitId)) lessonsByUnit.set(l.unitId, []);
    lessonsByUnit.get(l.unitId)!.push(l);
  });

  const challengesByLesson = new Map<string, any[]>();
  allChallenges.forEach(c => {
    if (!challengesByLesson.has(c.lessonId)) challengesByLesson.set(c.lessonId, []);
    challengesByLesson.get(c.lessonId)!.push(c);
  });

  const optionsByChallenge = new Map<string, any[]>();
  allOptions.forEach(o => {
    if (!optionsByChallenge.has(o.challengeId)) optionsByChallenge.set(o.challengeId, []);
    optionsByChallenge.get(o.challengeId)!.push(o);
  });

  // Assemble the tree structure
  const unitsWithLessons = units.map((unit) => {
    const unitLessons = (lessonsByUnit.get(unit.id) || []).sort((a, b) => a.order - b.order);

    const lessonsWithDetails = unitLessons.map((lesson) => {
      const lessonChallenges = (challengesByLesson.get(lesson.id) || []).sort((a, b) => a.order - b.order);
      const currentLessonProgress = lessonProgressMap.get(lesson.id);

      const challengesWithDetails = lessonChallenges.map((challenge) => {
        const challengeOptions = optionsByChallenge.get(challenge.id) || [];
        const currentChallengeProgress = challengeProgressMap.get(challenge.id);

        return {
          ...challenge,
          challengeOptions,
          challengeProgress: currentChallengeProgress ? [currentChallengeProgress] : [],
        };
      });

      return {
        ...lesson,
        completed: currentLessonProgress?.completed || false,
        completionPercentage: currentLessonProgress?.completionPercentage || 0,
        xpEarned: currentLessonProgress?.xpEarned || 0,
        heartsEarned: currentLessonProgress?.heartsEarned || 0,
        challenges: challengesWithDetails,
      };
    });

    return {
      ...unit,
      lessons: lessonsWithDetails,
    };
  });

  return unitsWithLessons;
});


export const getCourses = cache(async () => {
  return await getAllCourses();
});

export const getCourseById = cache(async (courseId: string) => {
  return await getCourse(courseId);
});

export const getCourseProgress = cache(async () => {
  const userId = await getUserId();

  if (!userId) {
    return null;
  }

  const userProgress = await getFirebaseUserProgress(userId);

  if (!userProgress?.activeCourseId) {
    return null;
  }

  // Fetch only what we need in bulk
  const { getUnitsByCourse, getAllLessons, getUserLessonProgressList } = await import("@/lib/firebase-db");

  const [units, allLessons, lessonProgressList] = await Promise.all([
    getUnitsByCourse(userProgress.activeCourseId),
    getAllLessons(),
    getUserLessonProgressList(userId)
  ]);

  const unitIds = new Set(units.map(u => u.id));
  const courseLessons = allLessons.filter(l => unitIds.has(l.unitId));
  const lessonProgressMap = new Map(lessonProgressList.map(p => [p.lessonId, p]));

  let completedLessons = 0;
  const totalLessons = courseLessons.length;

  courseLessons.forEach(lesson => {
    if (lessonProgressMap.get(lesson.id)?.completed) {
      completedLessons++;
    }
  });

  return {
    activeCourseId: userProgress.activeCourseId,
    completedLessons,
    totalLessons,
    percentage: totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
  };
});


export const getLessonPercentage = cache(async (lessonId: string) => {
  const userId = await getUserId();

  if (!userId) {
    return 0;
  }

  const progress = await getLessonProgress(userId, lessonId);
  return progress?.completionPercentage || 0;
});

export const getLessonIsCompleted = cache(async (lessonId: string) => {
  const userId = await getUserId();
  if (!userId) return false;
  const progress = await getLessonProgress(userId, lessonId);
  return !!progress?.completed;
});


export const getUserSubscriptionStatus = cache(async () => {
  const userId = await getUserId();

  if (!userId) {
    return null;
  }

  const subscription = await getFirebaseUserSubscription(userId);

  if (!subscription) {
    return null;
  }

  const isActive = subscription.stripeCurrentPeriodEnd > Date.now();

  return {
    ...subscription,
    isActive,
  };
});

export const getLeaderboardStats = cache(async () => {
  try {
    const usersData = await getAllUsersData();

    if (!usersData || Object.keys(usersData).length === 0) {
      return { users: [], topTen: [], clans: [] };
    }



    // Map and assign house deterministically if not present
    const allUsers = Object.entries(usersData).map(([userId, value]) => {

      const user = value as any;

      // Deterministic house assignment based on userId string if not explicitly set
      let houseName = user.house;
      if (!houseName) {
        const charSum = userId.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
        houseName = HOUSES[charSum % HOUSES.length].name;
      }

      return {
        userId,
        userName: user.displayName || user.userName || user.email?.split('@')[0] || "User",
        userImageSrc: user.photoURL || user.userImageSrc || "",
        points: Number(user.points) || 0,
        house: houseName,
      };
    });

    // Sort for individual leaderboards
    const sortedUsers = [...allUsers].sort((a, b) => b.points - a.points);

    // Calculate clan stats
    const clanStats = HOUSES.map(house => {
      const members = allUsers.filter(u => u.house === house.name);
      return {
        name: house.name,
        points: members.reduce((acc, u) => acc + u.points, 0),
        color: house.color,
        icon: house.icon,
        memberCount: members.length,
      };
    }).sort((a, b) => b.points - a.points);

    return {
      users: sortedUsers,
      topTen: sortedUsers.slice(0, 10),
      clans: clanStats,
    };
  } catch (error) {
    console.error("Error fetching leaderboard stats:", error);
    return { users: [], topTen: [], clans: [] };
  }
});

export const getTopTenUsers = cache(async () => {
  const stats = await getLeaderboardStats();
  return stats.topTen || [];
});



export const getUserSubscriptionInfo = cache(async () => {
  return await getUserSubscriptionStatus();
});

export const getUserSubscription = cache(async () => {
  return await getUserSubscriptionStatus();
});

export const getLesson = cache(async (lessonId?: string) => {
  // If no lessonId provided, get the user's active lesson
  if (!lessonId) {
    const userProgress = await getUserProgress();
    if (!userProgress?.activeLessonId) {
      return null;
    }
    lessonId = userProgress.activeLessonId;
  }

  const { getLesson: getFirebaseLesson, getChallengesByLesson, getAllChallengeOptions } = await import("@/lib/firebase-db");

  const [lesson, challenges, allOptions] = await Promise.all([
    getFirebaseLesson(lessonId),
    getChallengesByLesson(lessonId),
    getAllChallengeOptions() // Bulk fetch options
  ]);

  if (!lesson) {
    return null;
  }

  // Filter options for these challenges in-memory
  const challengeIds = new Set(challenges.map(c => c.id));
  const optionsByChallenge = new Map<string, any[]>();

  allOptions.forEach(opt => {
    if (challengeIds.has(opt.challengeId)) {
      if (!optionsByChallenge.has(opt.challengeId)) {
        optionsByChallenge.set(opt.challengeId, []);
      }
      optionsByChallenge.get(opt.challengeId)!.push(opt);
    }
  });

  const challengesWithDetails = challenges.map((challenge) => {
    return {
      ...challenge,
      challengeOptions: optionsByChallenge.get(challenge.id) || [],
    };
  });

  return {
    ...lesson,
    challenges: challengesWithDetails,
  };
});

