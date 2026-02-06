"use client";

import { useState, useTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { completeLesson } from "@/actions/lesson-completion";
import { ArrowLeft, Lightbulb, Heart, HeartCrack } from "lucide-react";
import { getQuizByLessonId } from "@/config/quiz-content";
import { useHint, useRetryPass } from "@/actions/user-progress-extensions";
import { refillHearts, reduceHearts } from "@/actions/user-progress";
import { MAX_HEARTS, GAME_CONFIG } from "@/constants";
import { cn } from "@/lib/utils";


type QuizContentProps = {
  lessonId: number | string;
  lessonTitle: string;
  userProgress: any;
};

export const QuizContent = ({
  lessonId,
  lessonTitle,
  userProgress,
}: QuizContentProps) => {
  const router = useRouter();
  const { width, height } = useWindowSize();
  const [pending, startTransition] = useTransition();

  // Get ALL quiz questions from the CMS based on lesson ID
  let quizQuestions = getQuizByLessonId(lessonId);

  // Fallback to first quiz available if specific lesson quiz not found (for demo/testing)
  if (!quizQuestions || quizQuestions.length === 0) {
    console.log(`Quiz not found for lesson ${lessonId}, using fallback content.`);
    // Use the first lesson's quiz content as a generic fallback so users can proceed
    quizQuestions = getQuizByLessonId(1136);
  }

  if (!quizQuestions || quizQuestions.length === 0) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4 bg-[#F5F5F5] p-4 text-center">
        <Image
          src="/mascot_sad.svg"
          alt="Sad Mascot"
          height={150}
          width={150}
          className="mb-4"
        />
        <h1 className="text-2xl font-bold text-neutral-700">
          Quiz Content Coming Soon!
        </h1>
        <p className="max-w-[500px] text-muted-foreground">
          We are working hard to bring you a quiz for this lesson. Please check back later.
        </p>
        <p className="text-xs text-gray-400">Debug Lesson ID: {lessonId}</p>
        <Button
          onClick={() => router.back()}
          className="mt-4 w-full max-w-[200px]"
          variant="secondary"
        >
          Go Back
        </Button>
      </div>
    );
  }

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<boolean[]>(
    new Array(quizQuestions.length).fill(false)
  );

  // Hint System
  const [hintsCount, setHintsCount] = useState(userProgress.hints || 0);
  const [eliminatedAnswers, setEliminatedAnswers] = useState<number[]>([]);

  // Hearts System
  const [hearts, setHearts] = useState(userProgress.hearts);
  const [retryPasses, setRetryPasses] = useState(userProgress.retryPasses || 0);
  const [hasRefilled, setHasRefilled] = useState(false);
  const [outOfTime, setOutOfTime] = useState(false);

  // Timer System
  const [timeLeft, setTimeLeft] = useState(60);

  // Timer Effect - Countdown only
  useEffect(() => {
    if (showResult || hearts === 0 || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [showResult, hearts, timeLeft]);

  // Handle Time Up - Triggered exactly once when timeLeft reaches 0
  useEffect(() => {
    if (timeLeft === 0 && !showResult) {
      handleTimeUp();
    }
  }, [timeLeft, showResult]);

  const handleTimeUp = () => {
    // Reduce heart
    setHearts((prev: number) => Math.max(0, prev - 1));
    setOutOfTime(true);
    startTransition(async () => {
      try {
        await reduceHearts(userProgress.userId || user?.uid);
      } catch (err) {
        console.error("Failed to reduce hearts on time up");
      }
    });

    // End quiz
    setShowResult(true);
    toast.error("Time's Up! You lost a heart.");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleUseHint = () => {
    if (hintsCount <= 0) return;

    // Find wrong answers that aren't already eliminated
    const currentQ = quizQuestions[currentQuestion];
    const correctIndex = currentQ.correctAnswer;
    const wrongIndices = currentQ.options
      .map((_, idx) => idx)
      .filter(idx => idx !== correctIndex && !eliminatedAnswers.includes(idx));

    if (wrongIndices.length === 0) {
      toast.info("No more wrong answers to eliminate!");
      return;
    }

    // Eliminate one random wrong answer
    const randomIndex = Math.floor(Math.random() * wrongIndices.length);
    const eliminateIdx = wrongIndices[randomIndex];

    startTransition(async () => {
      try {
        await useHint(userProgress.userId || user?.uid);
        setHintsCount((prev: number) => prev - 1);
        setEliminatedAnswers((prev: number[]) => [...prev, eliminateIdx]);
        toast.success("Hint used! One wrong option removed.");
      } catch (error) {
        toast.error("Failed to use hint");
      }
    });
  };

  const handleUseRetryPass = () => {
    if (retryPasses <= 0) return;

    startTransition(async () => {
      try {
        await useRetryPass(userProgress.userId || user?.uid);
        setRetryPasses((prev: number) => prev - 1);
        setHearts(5); // Restore full hearts
        setHasRefilled(true);
        setAnsweredQuestions(new Array(quizQuestions.length).fill(false));
        setTimeLeft(60);
        toast.success("Retry Pass used! Hearts and Timer refilled.");
      } catch (error) {
        toast.error("Failed to use retry pass");
      }
    });
  };

  const handleRefill = () => {
    const refillCost = MAX_HEARTS * GAME_CONFIG.hearts.costPerHeart;
    if (userProgress.coins < refillCost) {
      toast.error("Insufficient coins!");
      return;
    }

    startTransition(async () => {
      try {
        await refillHearts(userProgress.userId || user?.uid);
        setHearts(MAX_HEARTS);
        setHasRefilled(true);
        setTimeLeft(60); // Reset timer too
        toast.success("Hearts refilled with coins!");
      } catch (error) {
        toast.error("Failed to refill hearts");
      }
    });
  };


  const handleAnswerSelect = (answerIndex: number) => {
    if (answeredQuestions[currentQuestion]) return;
    if (hearts === 0) return;
    if (timeLeft === 0) return; // Prevent answering if time is up

    setSelectedAnswer(answerIndex);

    // Check if answer is correct
    if (answerIndex === quizQuestions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    } else {
      // Wrong Answer handling
      setHearts((prev: number) => Math.max(0, prev - 1));

      startTransition(async () => {
        try {
          await reduceHearts(userProgress.userId || user?.uid);
        } catch (err) {
          console.error("Failed to reduce hearts");
        }
      });
    }

    // Mark question as answered
    const newAnswered = [...answeredQuestions];
    newAnswered[currentQuestion] = true;
    setAnsweredQuestions(newAnswered);
  };

  const handleNext = () => {
    if (hearts === 0 && !hasRefilled) return;

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setEliminatedAnswers([]); // Reset hints for next question
    } else {
      setShowResult(true);
    }
  };

  const handleRetry = () => {
    if (hearts === 0) {
      toast.error("You need at least 1 heart to try again!");
      return;
    }
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setOutOfTime(false);
    setAnsweredQuestions(new Array(quizQuestions.length).fill(false));
    setEliminatedAnswers([]);
    // Don't refill hearts here, use current state
    setTimeLeft(60); // Reset timer on retry
  };



  const { user } = useAuth();
  const handleNextLesson = () => {
    if (!user) return;
    startTransition(async () => {
      try {
        await completeLesson(lessonId, user.uid);
        toast.success("Lesson completed! 🎉");
        router.push("/learn");
      } catch (error) {
        toast.error("Failed to complete lesson");
        console.error(error);
      }
    });
  };

  // If hearts run out
  if (hearts === 0) {
    return (
      <div className="flex h-screen flex-col items-center justify-center p-4 text-center bg-black/90 z-50 fixed inset-0">
        <Image src="/mascot_sad.svg" alt="Out of hearts" width={100} height={100} className="mb-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
        <h1 className="text-3xl font-bold text-red-500 mb-2">Out of Hearts!</h1>
        <p className="text-white/60 mb-2 max-w-sm">You made too many mistakes.</p>
        <p className="text-emerald-400 font-semibold mb-8 max-w-sm">❤️ 1 heart recovers every 1 hour.</p>

        <div className="flex flex-col gap-4 w-full max-w-xs">
          <Button
            onClick={handleRefill}
            disabled={pending || (userProgress.coins || 0) < (MAX_HEARTS * GAME_CONFIG.hearts.costPerHeart)}
            className="w-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white border-0 h-12 text-lg font-bold shadow-[0_0_20px_rgba(245,158,11,0.4)]"
          >
            {pending ? "Processing..." : `Buy Full Refill (${MAX_HEARTS * GAME_CONFIG.hearts.costPerHeart} Coins)`}
          </Button>

          <Button
            onClick={handleUseRetryPass}
            disabled={retryPasses === 0 || pending}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white border-0 h-12 text-lg font-bold shadow-[0_0_20px_rgba(168,85,247,0.4)]"
          >
            {pending ? "Restoring..." : `Use Retry Pass (${retryPasses})`}
          </Button>


          <Button
            variant="ghost"
            onClick={() => router.push('/learn')}
            className="text-white/40 hover:text-white hover:bg-white/10"
          >
            Quit Lesson
          </Button>
        </div>
      </div>
    );
  }

  const percentage = Math.round((score / quizQuestions.length) * 100);

  if (showResult) {
    return (
      <>
        {percentage >= 70 && (
          <Confetti
            recycle={false}
            numberOfPieces={500}
            tweenDuration={10000}
            width={width}
            height={height}
          />
        )}
        <div className="flex min-h-screen items-center justify-center p-4">
          <div
            className="w-full max-w-2xl p-8 rounded-2xl text-center"
            style={{
              background: "rgba(255, 255, 255, 0.15)",
              backdropFilter: "blur(20px) saturate(180%)",
              WebkitBackdropFilter: "blur(20px) saturate(180%)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)",
            }}
          >
            <div className="mb-6">
              <Image
                src={percentage >= 70 ? "/finish.svg" : "/heart.svg"}
                alt="Result"
                width={100}
                height={100}
                className="mx-auto"
              />
            </div>

            <h1
              className="text-3xl font-bold mb-4"
              style={{
                color: outOfTime ? "#EF4444" : "#FFFFFF",
                textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
              }}
            >
              {outOfTime ? "Failed Due to Out of Time" : (percentage >= 70 ? "Great Job!" : "Keep Practicing!")}
            </h1>

            <p
              className="text-xl mb-6"
              style={{
                color: "#E6D7FF",
                textShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
              }}
            >
              You scored {score} out of {quizQuestions.length} ({percentage}%)
            </p>

            <div className="flex gap-4 justify-center flex-wrap">
              <Button
                onClick={handleRetry}
                style={{
                  background:
                    "linear-gradient(135deg, rgba(168, 85, 247, 0.9), rgba(139, 92, 246, 0.9))",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  boxShadow: "0 4px 12px rgba(168, 85, 247, 0.4)",
                  color: "#ffffff",
                  textShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
                }}
              >
                Try Again
              </Button>
              <Button
                onClick={() => {
                  console.log("Redirecting to lesson:", lessonId);
                  router.push(`/lesson/${lessonId}`);
                }}
                style={{
                  background: "linear-gradient(135deg, rgba(59, 130, 246, 0.9), rgba(37, 99, 235, 0.9))",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  boxShadow: "0 4px 12px rgba(59, 130, 246, 0.4)",
                  color: "#ffffff",
                  textShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
                }}
              >
                🎥 Back to Practice
              </Button>
              <Button
                onClick={handleNextLesson}
                disabled={pending}
                style={{
                  background:
                    "linear-gradient(135deg, rgba(16, 185, 129, 0.9), rgba(5, 150, 105, 0.9))",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  boxShadow: "0 4px 12px rgba(16, 185, 129, 0.4)",
                  color: "#ffffff",
                  textShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
                }}
              >
                {pending ? "Completing..." : "Next Lesson →"}
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  const question = quizQuestions[currentQuestion];
  const isAnswered = answeredQuestions[currentQuestion];
  const isCorrect = selectedAnswer === question.correctAnswer;

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header with Back Button */}
      <div
        className="sticky top-0 z-50 p-4"
        style={{
          background: "rgba(255, 255, 255, 0.12)",
          border: "1px solid rgba(255, 255, 255, 0.25)",
          backdropFilter: "blur(18px) saturate(180%)",
          WebkitBackdropFilter: "blur(18px) saturate(180%)",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.2)",
        }}
      >
        <div className="flex items-center justify-between">
          <Button
            onClick={() => router.push(`/lesson/${lessonId}`)}
            size="sm"
            variant="ghost"
            style={{
              background: "rgba(255, 255, 255, 0.2)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              backdropFilter: "blur(5px)",
            }}
          >
            <ArrowLeft
              className="h-5 w-5 stroke-2"
              style={{
                color: "#FFFFFF",
                filter: "drop-shadow(0 2px 4px rgba(0, 0, 0, 0.5))",
              }}
            />
          </Button>

          {/* Timer Display */}
          <div
            className={cn(
              "px-4 py-2 rounded-xl font-bold text-white border border-white/30 backdrop-blur-md shadow-lg",
              timeLeft <= 10 ? "bg-red-500/50 animate-pulse" : "bg-white/10"
            )}
          >
            ⏳ {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      {/* Quiz Content */}
      <div className="flex flex-1 items-center justify-center p-4">
        <div
          className="w-full max-w-3xl p-8 rounded-2xl"
          style={{
            background: "rgba(255, 255, 255, 0.15)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
            boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.2)",
          }}
        >
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-xl font-bold"
                style={{
                  color: "#FFFFFF",
                  textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
                }}
              >
                {lessonTitle}
              </h2>
              <div className="flex items-center gap-4">
                {/* Hint Button */}
                <div className="flex items-center gap-1">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={handleUseHint}
                    disabled={hintsCount === 0 || answeredQuestions[currentQuestion]}
                    className="hover:bg-white/10 text-yellow-400 disabled:opacity-50"
                    title="Use a Hint"
                  >
                    <Lightbulb className="w-5 h-5 fill-current" />
                    <span className="ml-1 font-bold">{hintsCount}</span>
                  </Button>
                </div>
                <span
                  className="text-sm font-semibold"
                  style={{
                    color: "#E6D7FF",
                    textShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
                  }}
                >
                  Question {currentQuestion + 1} of {quizQuestions.length}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div
              className="w-full h-3 rounded-full overflow-hidden"
              style={{
                background: "rgba(255, 255, 255, 0.2)",
              }}
            >
              <div
                className="h-full transition-all duration-300"
                style={{
                  width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
                  background:
                    "linear-gradient(135deg, rgba(219, 39, 119, 0.9), rgba(168, 85, 247, 0.9))",
                }}
              />
            </div>
          </div>

          {/* Question */}
          <h3
            className="text-2xl font-bold mb-8"
            style={{
              color: "#FFFFFF",
              textShadow: "0 2px 4px rgba(0, 0, 0, 0.3)",
            }}
          >
            {question.question}
          </h3>

          {/* Options */}
          <div className="space-y-4 mb-8">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index;
              const showCorrect = isAnswered && index === question.correctAnswer;
              const showWrong = isAnswered && isSelected && !isCorrect;
              const isEliminated = eliminatedAnswers.includes(index);

              if (isEliminated) {
                return (
                  <div key={index} className="w-full p-4 rounded-xl text-left bg-white/5 border border-white/10 opacity-30 cursor-not-allowed">
                    <span className="font-semibold text-white/30 line-through">
                      {option}
                    </span>
                  </div>
                );
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={isAnswered}
                  className="w-full p-4 rounded-xl text-left transition-all hover:scale-[1.02] disabled:cursor-not-allowed"
                  style={{
                    background: showCorrect
                      ? "rgba(34, 197, 94, 0.3)"
                      : showWrong
                        ? "rgba(239, 68, 68, 0.3)"
                        : isSelected
                          ? "rgba(255, 255, 255, 0.3)"
                          : "rgba(255, 255, 255, 0.15)",
                    backdropFilter: "blur(10px)",
                    border: showCorrect
                      ? "2px solid rgba(34, 197, 94, 0.8)"
                      : showWrong
                        ? "2px solid rgba(239, 68, 68, 0.8)"
                        : "1px solid rgba(255, 255, 255, 0.3)",
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  <span
                    className="font-semibold"
                    style={{
                      color: "#FFFFFF",
                      textShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
                    }}
                  >
                    {option}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Next Button */}
          {isAnswered && (
            <div className="flex justify-end">
              <Button
                onClick={handleNext}
                style={{
                  background:
                    "linear-gradient(135deg, rgba(219, 39, 119, 0.9), rgba(168, 85, 247, 0.9))",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                  boxShadow: "0 4px 12px rgba(219, 39, 119, 0.4)",
                  color: "#ffffff",
                  textShadow: "0 1px 2px rgba(0, 0, 0, 0.2)",
                }}
              >
                {currentQuestion < quizQuestions.length - 1 ? "Next" : "Finish"}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
