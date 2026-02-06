"use client";

import { useState, useTransition } from "react";

import Image from "next/image";
import { useRouter } from "next/navigation";
import Confetti from "react-confetti";
import { useAudio, useWindowSize } from "react-use";
import { toast } from "sonner";

import { completeLesson } from "@/actions/lesson-completion";
import { challengeOptions, challenges, userSubscription } from "@/db/schema";

import { Footer } from "./footer";
import { Header } from "./header";
import { ResultCard } from "./result-card";

type Quiz2Props = {
  initialPercentage: number;
  initialHearts: number;
  initialLessonId: number | string;
  initialLessonChallenges: (typeof challenges.$inferSelect & {
    completed: boolean;
    challengeOptions: (typeof challengeOptions.$inferSelect)[];
  })[];
  userSubscription:
    | (typeof userSubscription.$inferSelect & {
        isActive: boolean;
      })
    | null;
};

import { getPlaylistByLessonId } from "@/config/video-playlists";

export const Quiz2 = ({
  initialPercentage,
  initialHearts,
  initialLessonId,
  initialLessonChallenges,
  userSubscription,
}: Quiz2Props) => {
  const { width, height } = useWindowSize();
  const router = useRouter();
  const [finishAudio] = useAudio({
    src: "/finish.mp3",
    autoPlay: true,
  });

  const [lessonId] = useState(initialLessonId);
  const [hearts] = useState(initialHearts);
  const [challenges] = useState(initialLessonChallenges);
  const [pending, startTransition] = useTransition();
  
  // Get playlist from CMS based on lessonId
  const playlistVideos = getPlaylistByLessonId(lessonId);
  
  const [currentVideoId, setCurrentVideoId] = useState(playlistVideos[0].id);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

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

  const handleComplete = () => {
    startTransition(async () => {
      try {
        await completeLesson(lessonId);
        toast.success("Lesson completed! 🎉");
        // Don't redirect - let the page refresh to show completion screen
        router.refresh();
      } catch (error) {
        toast.error("Failed to complete lesson");
        console.error(error);
      }
    });
  };

  const isLastVideo = currentVideoIndex === playlistVideos.length - 1;

  return (
    <>
      <Header
        hearts={hearts}
        percentage={initialPercentage}
        hasActiveSubscription={!!userSubscription?.isActive}
      />

      <div className="flex-1 bg-white overflow-hidden" style={{ color: '#000000' }}>
        <style jsx global>{`
          .lesson-page * {
            color: #000000 !important;
            text-shadow: none !important;
          }
          .lesson-page h1, .lesson-page h2, .lesson-page h3, .lesson-page h4, .lesson-page h5, .lesson-page h6 {
            color: #1f2937 !important;
            text-shadow: none !important;
          }
          .lesson-page p, .lesson-page span, .lesson-page div {
            color: #374151 !important;
            text-shadow: none !important;
          }
        `}</style>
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
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                style={{ width: '100%', height: '100%', border: 'none' }}
              />
            </div>
            
            {/* Video Title */}
            <div className="px-2">
              <h1 className="text-xl lg:text-2xl font-bold" style={{ color: '#1f2937', textShadow: 'none' }}>
                {playlistVideos.find(v => v.id === currentVideoId)?.title}
              </h1>
            </div>

            {/* Scrollable Content Area Below Video */}
            <div className="px-2 pb-4 space-y-4">
              <div className="bg-gray-50 rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-3" style={{ color: '#1f2937', textShadow: 'none' }}>About this lesson</h2>
                <p className="leading-relaxed" style={{ color: '#4b5563', textShadow: 'none' }}>
                  Watch the video above to learn the concepts. Take your time and feel free to pause and rewind as needed.
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-3" style={{ color: '#1f2937', textShadow: 'none' }}>Learning Objectives</h2>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="mt-1" style={{ color: '#16a34a', textShadow: 'none' }}>✓</span>
                    <span style={{ color: '#4b5563', textShadow: 'none' }}>Understand the core concepts presented in the video</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1" style={{ color: '#16a34a', textShadow: 'none' }}>✓</span>
                    <span style={{ color: '#4b5563', textShadow: 'none' }}>Practice the techniques demonstrated</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1" style={{ color: '#16a34a', textShadow: 'none' }}>✓</span>
                    <span style={{ color: '#4b5563', textShadow: 'none' }}>Apply what you've learned to real-world scenarios</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h2 className="text-lg font-semibold mb-3" style={{ color: '#1f2937', textShadow: 'none' }}>Additional Resources</h2>
                <p className="leading-relaxed mb-4" style={{ color: '#4b5563', textShadow: 'none' }}>
                  Explore more content and practice exercises to reinforce your learning.
                </p>
                <div className="space-y-2">
                  <div className="p-3 bg-white rounded border border-gray-200">
                    <p className="text-sm font-medium" style={{ color: '#374151', textShadow: 'none' }}>📚 Documentation</p>
                  </div>
                  <div className="p-3 bg-white rounded border border-gray-200">
                    <p className="text-sm font-medium" style={{ color: '#374151', textShadow: 'none' }}>💻 Practice Exercises</p>
                  </div>
                  <div className="p-3 bg-white rounded border border-gray-200">
                    <p className="text-sm font-medium" style={{ color: '#374151', textShadow: 'none' }}>🎯 Quiz Questions</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="px-2 pb-4 flex gap-3">
                {/* Next Video Button */}
                {!isLastVideo && (
                  <button
                    onClick={handleNextVideo}
                    className="flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
                      color: '#ffffff',
                      boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                    }}
                  >
                    Next Video →
                  </button>
                )}
                
                {/* Take Quiz Button - Only show on last video */}
                {isLastVideo && (
                  <button
                    onClick={() => router.push(`/quiz/${lessonId}`)}
                    className="flex-1 py-4 px-6 rounded-xl font-bold text-lg transition-all hover:scale-105"
                    style={{
                      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                      color: '#ffffff',
                      boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
                    }}
                  >
                    📝 Take Quiz
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Side - Video Playlist */}
          <div 
            className="hidden lg:flex lg:flex-col lg:w-[320px] xl:w-[380px] rounded-xl overflow-hidden"
            style={{
              maxHeight: 'calc(100vh - 180px)',
              background: 'rgba(255, 255, 255, 0.15)',
              backdropFilter: 'blur(20px) saturate(180%)',
              WebkitBackdropFilter: 'blur(20px) saturate(180%)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.2)'
            }}
          >
            {/* Playlist Header */}
            <div 
              className="p-4 border-b"
              style={{
                background: 'rgba(255, 255, 255, 0.25)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.3)'
              }}
            >
              <h2 className="text-lg font-bold" style={{ color: '#000000', textShadow: 'none' }}>
                Lesson Playlist 2
              </h2>
              <p className="text-sm mt-1" style={{ color: '#1f2937', textShadow: 'none' }}>
                {playlistVideos.length} videos
              </p>
            </div>

            {/* Playlist Items */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {playlistVideos.map((video, index) => (
                <button
                  key={video.id}
                  onClick={() => handleVideoSelect(video.id, index)}
                  className="w-full text-left p-3 rounded-lg transition-all hover:scale-[1.02]"
                  style={{
                    background: currentVideoId === video.id 
                      ? 'rgba(255, 255, 255, 0.4)' 
                      : 'rgba(255, 255, 255, 0.2)',
                    border: currentVideoId === video.id
                      ? '2px solid rgba(219, 39, 119, 0.5)'
                      : '1px solid rgba(255, 255, 255, 0.3)',
                    boxShadow: currentVideoId === video.id
                      ? '0 4px 12px rgba(219, 39, 119, 0.2)'
                      : '0 2px 8px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  <div className="flex items-start gap-3">
                    {/* Video Number */}
                    <div 
                      className="flex-shrink-0 w-8 h-8 rounded flex items-center justify-center font-bold text-sm"
                      style={{
                        background: currentVideoId === video.id
                          ? 'linear-gradient(135deg, rgba(219, 39, 119, 0.8), rgba(168, 85, 247, 0.8))'
                          : 'rgba(0, 0, 0, 0.1)',
                        color: currentVideoId === video.id ? '#ffffff' : '#000000'
                      }}
                    >
                      {index + 1}
                    </div>

                    {/* Video Info */}
                    <div className="flex-1 min-w-0">
                      <h3 
                        className="text-sm font-semibold line-clamp-2 mb-1"
                        style={{ color: '#000000', textShadow: 'none' }}
                      >
                        {video.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        {currentVideoId === video.id && (
                          <span 
                            className="text-xs font-medium"
                            style={{ color: '#db2777', textShadow: 'none' }}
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
              className="p-3 border-t"
              style={{
                background: 'rgba(255, 255, 255, 0.25)',
                borderTop: '1px solid rgba(255, 255, 255, 0.3)'
              }}
            >
              <p className="text-xs text-center" style={{ color: '#374151', textShadow: 'none' }}>
                Video {currentVideoIndex + 1} of {playlistVideos.length} • Click to switch
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
