import { ref, set, get, update, push, remove, query, orderByChild, equalTo } from "firebase/database";
import { database } from "@/lib/firebase";

// Helper function to generate unique IDs
const generateId = () => push(ref(database)).key!;

// Database structure interfaces matching the schema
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
  title: string;
  unitId: string;
  courseName?: string;  // For Notion integration
  unitName?: string;    // For Notion integration
  order: number;
  xpReward: number;
}

export interface Challenge {
  id: string;
  lessonId: string;
  type: "SELECT" | "ASSIST";
  question: string;
  order: number;
}

export interface ChallengeOption {
  id: string;
  challengeId: string;
  text: string;
  correct: boolean;
  imageSrc?: string;
  audioSrc?: string;
}

export interface ChallengeProgress {
  id: string;
  userId: string;
  challengeId: string;
  completed: boolean;
}

export interface LessonProgress {
  id: string;
  userId: string;
  lessonId: string;
  completed: boolean;
  completionPercentage: number;
  xpEarned: number;
  heartsEarned: number;
}

export interface UserProgress {
  userId: string;
  userName: string;
  userImageSrc: string;
  activeCourseId?: string;
  hearts: number;
  points: number;
  coins: number;
  activeLessonId?: string;
  claimedQuests?: string[];
}

export interface UserSubscription {
  id: string;
  userId: string;
  stripeCustomerId: string;
  stripeSubscriptionId: string;
  stripePriceId: string;
  stripeCurrentPeriodEnd: number; // timestamp
}

// ==================== COURSES ====================

export const createCourse = async (course: Omit<Course, "id">) => {
  const id = generateId();
  const courseRef = ref(database, `courses/${id}`);
  await set(courseRef, { id, ...course });
  return { id, ...course };
};

export const getCourse = async (id: string): Promise<Course | null> => {
  if (!id) return null;
  const courseRef = ref(database, `courses/${id}`);
  const snapshot = await get(courseRef);
  return snapshot.exists() ? snapshot.val() : null;
};

export const getAllCourses = async (): Promise<Course[]> => {
  const coursesRef = ref(database, "courses");
  const snapshot = await get(coursesRef);
  if (!snapshot.exists()) return [];

  const courses = snapshot.val();
  return Object.values(courses);
};

export const updateCourse = async (id: string, data: Partial<Course>) => {
  const courseRef = ref(database, `courses/${id}`);
  await update(courseRef, data);
};

export const deleteCourse = async (id: string) => {
  const courseRef = ref(database, `courses/${id}`);
  await remove(courseRef);
};

// ==================== UNITS ====================

export const createUnit = async (unit: Omit<Unit, "id">) => {
  const id = generateId();
  const unitRef = ref(database, `units/${id}`);
  await set(unitRef, { id, ...unit });
  return { id, ...unit };
};

export const getUnit = async (id: string): Promise<Unit | null> => {
  if (!id) return null;
  const unitRef = ref(database, `units/${id}`);
  const snapshot = await get(unitRef);
  return snapshot.exists() ? snapshot.val() : null;
};

export const getUnitsByCourse = async (courseId: string): Promise<Unit[]> => {
  const unitsRef = ref(database, "units");
  const unitsQuery = query(unitsRef, orderByChild("courseId"), equalTo(courseId));
  const snapshot = await get(unitsQuery);

  if (!snapshot.exists()) return [];

  const units: Unit[] = Object.values(snapshot.val());
  return units.sort((a, b) => a.order - b.order);
};

export const updateUnit = async (id: string, data: Partial<Unit>) => {
  const unitRef = ref(database, `units/${id}`);
  await update(unitRef, data);
};

export const deleteUnit = async (id: string) => {
  const unitRef = ref(database, `units/${id}`);
  await remove(unitRef);
};

// ==================== LESSONS ====================

export const createLesson = async (lesson: Omit<Lesson, "id">) => {
  const id = generateId();
  const lessonRef = ref(database, `lessons/${id}`);
  await set(lessonRef, { id, ...lesson });
  return { id, ...lesson };
};

export const getLesson = async (id: string): Promise<Lesson | null> => {
  if (!id) return null;
  const lessonRef = ref(database, `lessons/${id}`);
  const snapshot = await get(lessonRef);
  return snapshot.exists() ? snapshot.val() : null;
};

export const getLessonsByUnit = async (unitId: string): Promise<Lesson[]> => {
  if (!unitId) return [];
  const lessonsRef = ref(database, "lessons");
  const lessonsQuery = query(lessonsRef, orderByChild("unitId"), equalTo(unitId));
  const snapshot = await get(lessonsQuery);

  if (!snapshot.exists()) return [];

  const lessons: Lesson[] = Object.values(snapshot.val());
  return lessons.sort((a, b) => a.order - b.order);
};

export const updateLesson = async (id: string, data: Partial<Lesson>) => {
  const lessonRef = ref(database, `lessons/${id}`);
  await update(lessonRef, data);
};

export const deleteLesson = async (id: string) => {
  const lessonRef = ref(database, `lessons/${id}`);
  await remove(lessonRef);
};

export const getAllLessons = async (): Promise<Lesson[]> => {
  const lessonsRef = ref(database, "lessons");
  const snapshot = await get(lessonsRef);
  if (!snapshot.exists()) return [];
  return Object.values(snapshot.val());
};


// ==================== USER PROGRESS ====================

export const createUserProgress = async (progress: UserProgress) => {
  const userProgressRef = ref(database, `userProgress/${progress.userId}`);
  await set(userProgressRef, progress);
  return progress;
};

export const getUserProgress = async (userId: string): Promise<UserProgress | null> => {
  if (!userId) return null;
  const userProgressRef = ref(database, `userProgress/${userId}`);
  const snapshot = await get(userProgressRef);

  // ... helper ...
  const ensureArray = (val: any) => {
    if (!val) return [];
    if (Array.isArray(val)) return val;
    return Object.values(val);
  };

  if (snapshot.exists()) {
    const data = snapshot.val();
    return {
      ...data,
      claimedQuests: ensureArray(data.claimedQuests)
    };
  }

  // If userProgress doesn't exist, check users path and create it
  const userRef = ref(database, `users/${userId}`);
  const userSnapshot = await get(userRef);

  if (userSnapshot.exists()) {
    const userData = userSnapshot.val();

    // Create userProgress from users data with explicit number conversion
    const userProgress: UserProgress = {
      userId: userId,
      userName: userData.displayName || "User",
      userImageSrc: userData.photoURL || "",
      hearts: Number(userData.hearts) || 5,
      points: Number(userData.points) || 0,
      coins: Number(userData.coins) || 0,
      claimedQuests: ensureArray(userData.claimedQuests),
    };

    if (userData.activeCourse) {
      userProgress.activeCourseId = String(userData.activeCourse);
    }
    await set(userProgressRef, userProgress);
    console.log("✅ Created userProgress from users data:", userProgress);
    return userProgress;
  }
  return null;
};

export const updateUserProgress = async (userId: string, data: Partial<UserProgress>) => {
  const updates: any = {};

  // Update userProgress path
  Object.keys(data).forEach(key => {
    updates[`userProgress/${userId}/${key}`] = (data as any)[key];
  });

  // Also update users path to keep UI in sync (hook listens to /users)
  Object.keys(data).forEach(key => {
    let usersKey = key;
    if (key === "activeCourseId") usersKey = "activeCourse";
    if (key === "userName") usersKey = "displayName";
    if (key === "userImageSrc") usersKey = "photoURL";

    updates[`users/${userId}/${usersKey}`] = (data as any)[key];
  });

  await update(ref(database), updates);
};

// ==================== LESSON PROGRESS ====================

export const createLessonProgress = async (progress: Omit<LessonProgress, "id">) => {
  const id = generateId();
  const progressRef = ref(database, `lessonProgress/${id}`);
  await set(progressRef, { id, ...progress });
  return { id, ...progress };
};

export const getLessonProgress = async (userId: string, lessonId: string): Promise<LessonProgress | null> => {
  if (!userId || !lessonId) return null;
  const progressRef = ref(database, "lessonProgress");

  try {
    const progressQuery = query(progressRef, orderByChild("userId"), equalTo(userId));
    const snapshot = await get(progressQuery);

    if (!snapshot.exists()) return null;

    const userProgressList: LessonProgress[] = Object.values(snapshot.val());
    return userProgressList.find(p => p.lessonId === lessonId) || null;
  } catch (error: any) {
    if (error.message?.includes("Index not defined")) {
      const snapshot = await get(progressRef);
      if (!snapshot.exists()) return null;
      const all: LessonProgress[] = Object.values(snapshot.val());
      return all.find(p => p.userId === userId && p.lessonId === lessonId) || null;
    }
    throw error;
  }
};

export const getUserLessonProgressList = async (userId: string): Promise<LessonProgress[]> => {
  if (!userId) return [];
  const progressRef = ref(database, "lessonProgress");

  try {
    const progressQuery = query(progressRef, orderByChild("userId"), equalTo(userId));
    const snapshot = await get(progressQuery);
    if (!snapshot.exists()) return [];
    return Object.values(snapshot.val());
  } catch (error: any) {
    if (error.message?.includes("Index not defined")) {
      console.warn("⚠️ Firebase Index missing for lessonProgress (bulk). Fetching all (slow). Add .indexOn: 'userId' to rules.");
      const snapshot = await get(progressRef);
      if (!snapshot.exists()) return [];
      const all: LessonProgress[] = Object.values(snapshot.val());
      return all.filter(p => p.userId === userId);
    }
    throw error;
  }
};

export const updateLessonProgress = async (id: string, data: Partial<LessonProgress>) => {
  const progressRef = ref(database, `lessonProgress/${id}`);
  await update(progressRef, data);
};

// ==================== CHALLENGES ====================

export const createChallenge = async (challenge: Omit<Challenge, "id">) => {
  const id = generateId();
  const challengeRef = ref(database, `challenges/${id}`);
  await set(challengeRef, { id, ...challenge });
  return { id, ...challenge };
};

export const getChallenge = async (id: string): Promise<Challenge | null> => {
  if (!id) return null;
  const challengeRef = ref(database, `challenges/${id}`);
  const snapshot = await get(challengeRef);
  return snapshot.exists() ? snapshot.val() : null;
};

export const getChallengesByLesson = async (lessonId: string): Promise<Challenge[]> => {
  if (!lessonId) return [];
  const challengesRef = ref(database, "challenges");
  const challengesQuery = query(challengesRef, orderByChild("lessonId"), equalTo(lessonId));
  const snapshot = await get(challengesQuery);
  if (!snapshot.exists()) return [];
  const challenges: Challenge[] = Object.values(snapshot.val());
  return challenges.sort((a, b) => a.order - b.order);
};

export const getAllChallenges = async (): Promise<Challenge[]> => {
  const challengesRef = ref(database, "challenges");
  const snapshot = await get(challengesRef);
  if (!snapshot.exists()) return [];
  return Object.values(snapshot.val());
};


// ==================== CHALLENGE OPTIONS ====================

export const createChallengeOption = async (option: Omit<ChallengeOption, "id">) => {
  const id = generateId();
  const optionRef = ref(database, `challengeOptions/${id}`);
  await set(optionRef, { id, ...option });
  return { id, ...option };
};

export const getChallengeOptions = async (challengeId: string): Promise<ChallengeOption[]> => {
  if (!challengeId) return [];
  const optionsRef = ref(database, "challengeOptions");
  const optionsQuery = query(optionsRef, orderByChild("challengeId"), equalTo(challengeId));
  const snapshot = await get(optionsQuery);
  if (!snapshot.exists()) return [];
  return Object.values(snapshot.val());
};

export const getAllChallengeOptions = async (): Promise<ChallengeOption[]> => {
  const optionsRef = ref(database, "challengeOptions");
  const snapshot = await get(optionsRef);
  if (!snapshot.exists()) return [];
  return Object.values(snapshot.val());
};


// ==================== CHALLENGE PROGRESS ====================

export const createChallengeProgress = async (progress: Omit<ChallengeProgress, "id">) => {
  const id = generateId();
  const progressRef = ref(database, `challengeProgress/${id}`);
  await set(progressRef, { id, ...progress });
  return { id, ...progress };
};

export const getChallengeProgress = async (userId: string, challengeId: string): Promise<ChallengeProgress | null> => {
  if (!userId || !challengeId) return null;
  const progressRef = ref(database, "challengeProgress");

  try {
    const progressQuery = query(progressRef, orderByChild("userId"), equalTo(userId));
    const snapshot = await get(progressQuery);

    if (!snapshot.exists()) return null;

    const userProgressList: ChallengeProgress[] = Object.values(snapshot.val());
    return userProgressList.find(p => p.challengeId === challengeId) || null;
  } catch (error: any) {
    if (error.message?.includes("Index not defined")) {
      const snapshot = await get(progressRef);
      if (!snapshot.exists()) return null;
      const all: ChallengeProgress[] = Object.values(snapshot.val());
      return all.find(p => p.userId === userId && p.challengeId === challengeId) || null;
    }
    throw error;
  }
};

export const getUserChallengeProgressList = async (userId: string): Promise<ChallengeProgress[]> => {
  if (!userId) return [];
  const progressRef = ref(database, "challengeProgress");

  try {
    const progressQuery = query(progressRef, orderByChild("userId"), equalTo(userId));
    const snapshot = await get(progressQuery);
    if (!snapshot.exists()) return [];
    return Object.values(snapshot.val());
  } catch (error: any) {
    if (error.message?.includes("Index not defined")) {
      console.warn("⚠️ Firebase Index missing for challengeProgress (bulk). Fetching all (slow). Add .indexOn: 'userId' to rules.");
      const snapshot = await get(progressRef);
      if (!snapshot.exists()) return [];
      const all: ChallengeProgress[] = Object.values(snapshot.val());
      return all.filter(p => p.userId === userId);
    }
    throw error;
  }
};

// ==================== USER SUBSCRIPTION ====================

export const createUserSubscription = async (subscription: Omit<UserSubscription, "id">) => {
  const id = generateId();
  const subscriptionRef = ref(database, `userSubscriptions/${id}`);
  await set(subscriptionRef, { id, ...subscription });
  return { id, ...subscription };
};

export const getUserSubscription = async (userId: string): Promise<UserSubscription | null> => {
  if (!userId) return null;
  const subscriptionsRef = ref(database, "userSubscriptions");

  try {
    const subscriptionQuery = query(subscriptionsRef, orderByChild("userId"), equalTo(userId));
    const snapshot = await get(subscriptionQuery);

    if (!snapshot.exists()) return null;

    const subscriptions: UserSubscription[] = Object.values(snapshot.val());
    return subscriptions[0] || null;
  } catch (error: any) {
    if (error.message?.includes("Index not defined")) {
      console.warn("⚠️ Firebase Index missing for userSubscriptions. Fetching all (slow). Add .indexOn: 'userId' to rules.");
      const snapshot = await get(subscriptionsRef);
      if (!snapshot.exists()) return null;
      const all: UserSubscription[] = Object.values(snapshot.val());
      return all.find(s => s.userId === userId) || null;
    }
    throw error;
  }
};

export const updateUserSubscription = async (id: string, data: Partial<UserSubscription>) => {
  const subscriptionRef = ref(database, `userSubscriptions/${id}`);
  await update(subscriptionRef, data);
};
export const getAllUsersData = async () => {
  const usersRef = ref(database, "users");
  const snapshot = await get(usersRef);
  return snapshot.exists() ? snapshot.val() : {};
};
