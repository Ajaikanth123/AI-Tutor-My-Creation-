import { getLesson, getUserProgress, getUserSubscription } from "@/db/queries-firebase";

import { QuizNotion } from "../quiz-notion";

type LessonIdPageProps = {
  params: {
    lessonId: string;
  };
};

const LessonIdPage = async ({ params }: LessonIdPageProps) => {
  const lessonData = getLesson(params.lessonId);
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
          <h1 className="text-2xl font-bold mb-4">Lesson Not Found</h1>
          <p className="text-gray-600 mb-4">
            The lesson you're looking for doesn't exist yet.
          </p>
          <p className="text-sm text-gray-500">Lesson ID: {params.lessonId}</p>
        </div>
      </div>
    );
  }

  // Use default values if userProgress is not available
  const hearts = userProgress?.hearts ?? 5;
  const initialPercentage =
    lesson.challenges && lesson.challenges.length > 0
      ? (lesson.challenges.filter((challenge: any) => challenge.completed).length /
        lesson.challenges.length) *
      100
      : 0;

  return (
    <QuizNotion
      initialLessonId={lesson.id}
      initialHearts={hearts}
      initialPercentage={initialPercentage}
      userSubscription={userSubscription as any}
      userProgress={userProgress as any}
      initialCompleted={isCompleted}
    />
  );
};

export default LessonIdPage;
