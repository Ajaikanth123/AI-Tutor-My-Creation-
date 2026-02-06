import { getLesson, getUserProgress, getUserSubscription } from "@/db/queries-firebase";

import { Quiz } from "./quiz";

const LessonPage = async () => {
  const lessonData = getLesson();
  const userProgressData = getUserProgress();
  const userSubscriptionData = getUserSubscription();

  const [lesson, userProgress, userSubscription] = await Promise.all([
    lessonData,
    userProgressData,
    userSubscriptionData,
  ]);

  const isCompleted = lesson ? await import("@/db/queries-firebase").then(m => m.getLessonIsCompleted(lesson.id.toString())) : false;


  // Handle missing data gracefully without redirecting
  if (!lesson) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">No Active Lesson</h1>
          <p className="text-neutral-400 mb-4">
            Please select a lesson from the learning path.
          </p>
        </div>
      </div>
    );
  }

  if (!userProgress) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-4">Loading...</h1>
          <p className="text-neutral-400">Setting up your progress...</p>
        </div>
      </div>
    );
  }

  const initialPercentage =
    lesson.challenges.length > 0
      ? (lesson.challenges.filter((challenge: any) => challenge.completed).length /
        lesson.challenges.length) *
      100
      : 0;

  return (
    <Quiz
      initialLessonId={lesson.id}
      initialLessonChallenges={lesson.challenges as any}
      initialHearts={userProgress.hearts}
      initialPercentage={initialPercentage}
      userSubscription={userSubscription as any}
      initialCompleted={isCompleted}
      userProgress={userProgress}
    />

  );
};

export default LessonPage;
