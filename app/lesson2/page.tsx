import { getLesson, getUserProgress, getUserSubscription } from "@/db/queries-firebase";

import { Quiz2 } from "../lesson/quiz2";

const Lesson2Page = async () => {
  const lessonData = getLesson();
  const userProgressData = getUserProgress();
  const userSubscriptionData = getUserSubscription();

  const [lesson, userProgress, userSubscription] = await Promise.all([
    lessonData,
    userProgressData,
    userSubscriptionData,
  ]);

  // Handle missing data gracefully without redirecting
  if (!lesson) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No Active Lesson</h1>
          <p className="text-gray-600 mb-4">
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
          <h1 className="text-2xl font-bold mb-4">Loading...</h1>
          <p className="text-gray-600">Setting up your progress...</p>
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
    <Quiz2
      initialLessonId={lesson.id}
      initialLessonChallenges={lesson.challenges as any}
      initialHearts={userProgress.hearts}
      initialPercentage={initialPercentage}
      userSubscription={userSubscription as any}
    />
  );
};

export default Lesson2Page;
