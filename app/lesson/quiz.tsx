"use client";

import { useState, useTransition } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";
import Confetti from "react-confetti";
import { useAudio, useWindowSize, useMount } from "react-use";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { refillHearts, reduceHearts } from "@/actions/user-progress";
import { completeLesson } from "@/actions/lesson-completion";
import { MAX_HEARTS, GAME_CONFIG } from "@/constants";
import { challengeOptions, challenges, userSubscription } from "@/db/schema";
import { cn } from "@/lib/utils";
import { Header } from "./header";
import { getPlaylistByLessonId } from "@/config/video-playlists";

type QuizProps = {
  initialPercentage: number;
  initialHearts: number;
  initialLessonId: number | string;
  initialCompleted?: boolean;
  initialLessonChallenges: (typeof challenges.$inferSelect & {
    completed: boolean;
    challengeOptions: (typeof challengeOptions.$inferSelect)[];
  })[];
  userSubscription:
  | (typeof userSubscription.$inferSelect & {
    isActive: boolean;
  })
  | null;
  userProgress?: any;
};


export const Quiz = ({
  initialPercentage,
  initialHearts,
  initialLessonId,
  initialCompleted = false,
  initialLessonChallenges,
  userSubscription,
  userProgress,
}: QuizProps) => {
  const { width, height } = useWindowSize();
  const router = useRouter();
  const [finishAudio] = useAudio({
    src: "/finish.mp3",
    autoPlay: true,
  });

  const [lessonId] = useState(initialLessonId);
  const [hearts, setHearts] = useState(initialHearts);
  const [percentage] = useState(initialPercentage);
  const [challenges] = useState(initialLessonChallenges);
  const [isCompleted, setIsCompleted] = useState(initialCompleted);
  const [pending, startTransition] = useTransition();

  const handleRefill = () => {
    const refillCost = MAX_HEARTS * GAME_CONFIG.hearts.costPerHeart;
    if ((userProgress?.coins || 0) < refillCost) {
      toast.error("Insufficient coins!");
      return;
    }

    startTransition(async () => {
      try {
        await refillHearts(userProgress.userId || user?.uid);
        setHearts(MAX_HEARTS);
        toast.success("Hearts refilled with coins!");
      } catch (error) {
        toast.error("Failed to refill hearts");
      }
    });
  };


  // Get playlist from CMS based on lessonId
  const playlistVideos = getPlaylistByLessonId(lessonId);

  // Debug: Log lesson ID and playlist
  console.log("Current Lesson ID:", lessonId);
  console.log("Playlist Videos:", playlistVideos);

  const [currentVideoId, setCurrentVideoId] = useState(playlistVideos[0].id);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  // Handle video end and autoplay next
  const handleVideoEnd = () => {
    const nextIndex = currentVideoIndex + 1;
    if (nextIndex < playlistVideos.length) {
      setCurrentVideoIndex(nextIndex);
      setCurrentVideoId(playlistVideos[nextIndex].id);
    }
  };

  const handleVideoSelect = (videoId: string, index: number) => {
    setCurrentVideoId(videoId);
    setCurrentVideoIndex(index);
  };

  const handleNextVideo = () => {
    const nextIndex = currentVideoIndex + 1;
    if (nextIndex < playlistVideos.length) {
      setCurrentVideoIndex(nextIndex);
      setCurrentVideoId(playlistVideos[nextIndex].id);
    }
  };

  const { user } = useAuth();
  const handleComplete = () => {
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

  const isLastVideo = currentVideoIndex === playlistVideos.length - 1;

  if (hearts === 0) {
    return (
      <div className="flex h-screen flex-col items-center justify-center p-4 text-center bg-black/90 z-[9999] fixed inset-0">
        <Image src="/mascot_sad.svg" alt="Out of hearts" width={100} height={100} className="mb-6 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
        <h1 className="text-3xl font-bold text-red-500 mb-2">Out of Hearts!</h1>
        <p className="text-white/60 mb-8 max-w-sm">You made too many mistakes in previous quizzes. Refill hearts in the shop to continue.</p>

        <div className="flex flex-col gap-4 w-full max-w-xs">
          <button
            onClick={() => router.push('/shop')}
            className="w-full h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-lg shadow-[0_0_20px_rgba(168,85,247,0.4)]"
          >
            Visit Shop
          </button>

          <button
            onClick={() => router.push('/learn')}
            className="text-white/40 hover:text-white hover:bg-white/10 py-3 rounded-lg"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header
        hearts={hearts}
        percentage={percentage}
        hasActiveSubscription={!!userSubscription?.isActive}
        heartsLastUpdatedAt={userProgress?.heartsLastUpdatedAt}
      />


      <div className="flex-1 bg-background overflow-hidden relative">
        <div className="lesson-page flex flex-col lg:flex-row gap-4 p-4 lg:p-6 max-w-[1800px] mx-auto h-full">
          {/* Left Side - YouTube Video Player (16:9) + Scrollable Content */}
          <div className="flex-1 flex flex-col gap-4 overflow-y-auto" style={{ maxHeight: 'calc(100vh - 180px)' }}>
            <div
              className="w-full bg-black rounded-xl overflow-hidden shadow-2xl flex-shrink-0"
              style={{
                aspectRatio: "16 / 9"
              }}
            >
              <iframe
                key={currentVideoId}
                width="100%"
                height="100%"
                src={`https://www.youtube.com/embed/${currentVideoId}?autoplay=1&rel=0&modestbranding=1&enablejsapi=1`}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ width: '100%', height: '100%' }}
              />
            </div>

            {/* Video Title */}
            <div className="px-2">
              <h1 className="text-xl lg:text-2xl font-bold text-foreground">
                {playlistVideos.find(v => v.id === currentVideoId)?.title}
              </h1>
            </div>

            {/* Scrollable Content Area Below Video */}
            <div className="px-2 pb-4 space-y-4">
              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-3 text-foreground">About this lesson</h2>
                <p className="leading-relaxed text-muted-foreground">
                  Watch the video above to learn the concepts. Take your time and feel free to pause and rewind as needed.
                </p>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-3 text-foreground">Learning Objectives</h2>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="mt-1 text-green-500">✓</span>
                    <span className="text-muted-foreground">Understand the core concepts presented in the video</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 text-green-500">✓</span>
                    <span className="text-muted-foreground">Practice the techniques demonstrated</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1 text-green-500">✓</span>
                    <span className="text-muted-foreground">Apply what you've learned to real-world scenarios</span>
                  </li>
                </ul>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                {/* Next Video Button */}
                {!isLastVideo && (
                  <button
                    onClick={handleNextVideo}
                    className="flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all hover:scale-105 text-white shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                    }}
                  >
                    Next Video →
                  </button>
                )}

                {/* Conditional Buttons - Only show on last video */}
                {isLastVideo && (
                  <div className="flex gap-4 w-full">
                    {/* Take Quiz Button - Always show but emphasize if not completed */}
                    {hearts === 0 ? (
                      <button
                        onClick={handleRefill}
                        disabled={pending || (userProgress?.coins || 0) < (MAX_HEARTS * GAME_CONFIG.hearts.costPerHeart)}
                        className="flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all hover:scale-105 text-white shadow-lg bg-gradient-to-r from-amber-400 to-orange-500 border-none shadow-amber-500/20"
                      >
                        {pending ? "Refilling..." : `❤️ Refill (${MAX_HEARTS * GAME_CONFIG.hearts.costPerHeart} Coins)`}
                      </button>
                    ) : (
                      <button
                        onClick={() => router.push(`/quiz/${lessonId}`)}
                        className={cn(
                          "flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all hover:scale-105 text-white shadow-lg flex items-center justify-center gap-2",
                          !isCompleted ? "bg-gradient-to-r from-fuchsia-500 to-purple-600 animate-pulse" : "bg-neutral-600 opacity-80"
                        )}
                      >
                        📝 {isCompleted ? "Review Quiz" : "Take Quiz"}
                      </button>
                    )}



                    {/* Complete Lesson Button - Only accessible after quiz */}
                    {isCompleted ? (
                      <button
                        onClick={handleComplete}
                        className="flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all hover:scale-105 text-white shadow-lg bg-gradient-to-r from-emerald-400 to-green-600 border border-green-300/30"
                      >
                        ✓ Complete Lesson
                      </button>
                    ) : (
                      <button
                        onClick={() => toast.error("Please complete the quiz first! ✨", {
                          style: { zIndex: 99999 }
                        })}
                        className="flex-1 py-4 px-6 rounded-xl font-bold text-lg bg-neutral-800 text-neutral-500 border border-neutral-700 cursor-not-allowed opacity-50"
                      >
                        ✓ Complete Lesson (Locked)
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Video Playlist */}
          <div
            className="hidden lg:flex lg:flex-col lg:w-[320px] xl:w-[380px] rounded-xl overflow-hidden bg-card border border-border shadow-xl"
            style={{
              maxHeight: 'calc(100vh - 180px)',
            }}
          >
            {/* Playlist Header */}
            <div
              className="p-4 border-b border-border bg-muted/50"
            >
              <h2 className="text-lg font-bold text-foreground">
                Lesson Playlist
              </h2>
              <p className="text-sm mt-1 text-muted-foreground">
                {playlistVideos.length} videos
              </p>
            </div>

            {/* Playlist Items */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {playlistVideos.map((video, index) => (
                <button
                  key={video.id}
                  onClick={() => handleVideoSelect(video.id, index)}
                  className={cn(
                    "w-full text-left p-3 rounded-lg transition-all hover:scale-[1.02] border",
                    currentVideoId === video.id
                      ? "bg-primary/20 border-primary shadow-sm"
                      : "bg-card hover:bg-muted border-transparent"
                  )}
                >
                  <div className="flex items-start gap-3">
                    {/* Video Number */}
                    <div
                      className={cn(
                        "flex-shrink-0 w-8 h-8 rounded flex items-center justify-center font-bold text-sm",
                        currentVideoId === video.id
                          ? "bg-primary text-white"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {index + 1}
                    </div>

                    {/* Video Info */}
                    <div className="flex-1 min-w-0">
                      <h3
                        className="text-sm font-semibold line-clamp-2 mb-1 text-foreground"
                      >
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        {currentVideoId === video.id && (
                          <span
                            className="text-xs font-medium text-primary"
                          >
                            ▶ Playing
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Playlist Footer */}
            <div
              className="p-3 border-t border-border bg-muted/50"
            >
              <p className="text-xs text-center text-muted-foreground">
                Video {currentVideoIndex + 1} of {playlistVideos.length} • Click to switch
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

