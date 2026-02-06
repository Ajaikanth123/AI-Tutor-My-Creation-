import { getLesson, getUserProgress } from "@/db/queries-firebase";
import { QuizContent } from "./quiz-content";

type QuizPageProps = {
  params: {
    lessonId: string;
  };
};

const QuizPage = async ({ params }: QuizPageProps) => {
  // Keep lessonId as string for Firebase compatibility
  const lessonId = params.lessonId;

  const lessonData = getLesson(lessonId);
  const userProgressData = getUserProgress();

  const [lesson, userProgress] = await Promise.all([
    lessonData,
    userProgressData,
  ]);

  // Handle missing data gracefully without redirecting
  if (!lesson) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Quiz Not Found</h1>
          <p className="text-gray-600 mb-4">
            The quiz for this lesson doesn't exist yet.
          </p>
          <p className="text-sm text-gray-500">Lesson ID: {lessonId}</p>
        </div>
      </div>
    );
  }

  const defaultUserProgress = {
    hearts: 5,
    points: 0,
    hasActiveSubscription: false,
  };

  const activeUserProgress = userProgress || defaultUserProgress;

  return (
    <QuizContent
      lessonId={lessonId}
      lessonTitle={`Lesson ${lessonId} Quiz`}
      userProgress={activeUserProgress}
    />
  );
};

export default QuizPage;
