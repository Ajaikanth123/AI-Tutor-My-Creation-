"use client";

import { useState, useEffect } from "react";
import { FeedWrapper } from "@/components/feed-wrapper";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { UserProgress } from "@/components/user-progress";
import { Promo } from "@/components/promo";
import { StreakHeatmap } from "@/components/streak-heatmap";
import { getNextHeartThreshold } from "@/lib/lesson-utils";
import { HEART_XP_THRESHOLDS, QUESTS } from "@/constants";

type AnalyticsClientProps = {
    userProgress: any;
};

export const AnalyticsClient = ({ userProgress }: AnalyticsClientProps) => {
    const [analyticsData, setAnalyticsData] = useState<any>(null);

    useEffect(() => {
        if (userProgress) {
            // Calculate analytics data
            const totalXp = userProgress.points || 0;
            const totalHearts = userProgress.hearts || 0;
            const completedQuests = QUESTS.filter(quest => totalXp >= quest.value);
            const nextHeartThreshold = getNextHeartThreshold(totalXp);

            // Calculate progress percentages for each quest
            const questProgress = QUESTS.map(quest => ({
                ...quest,
                completed: totalXp >= quest.value,
                progress: Math.min((totalXp / quest.value) * 100, 100)
            }));

            setAnalyticsData({
                totalXp,
                totalHearts,
                completedQuests: completedQuests.length,
                totalQuests: QUESTS.length,
                nextHeartThreshold,
                questProgress,
                xpToNextHeart: nextHeartThreshold ? nextHeartThreshold - totalXp : 0,
                completionRate: (completedQuests.length / QUESTS.length) * 100
            });
        }
    }, [userProgress]);

    const activeCourse = userProgress.activeCourse || { title: "Course", imageSrc: "/learn.svg" };

    if (!analyticsData) {
        return null;
    }

    return (
        <FeedWrapper>
            <div className="w-full">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-white mb-2">📊 Analytics Dashboard</h1>
                    <p className="text-white/70">Track your learning progress and achievements</p>
                </div>

                <div className="space-y-6">
                    {/* Overview Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-yellow-400 mb-2">
                                    {analyticsData.totalXp}
                                </div>
                                <div className="text-white/70 text-sm">Total XP Earned</div>
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-red-400 mb-2">
                                    {analyticsData.totalHearts}
                                </div>
                                <div className="text-white/70 text-sm">Hearts Earned</div>
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-green-400 mb-2">
                                    {analyticsData.completedQuests}
                                </div>
                                <div className="text-white/70 text-sm">Quests Completed</div>
                            </div>
                        </div>

                        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
                            <div className="text-center">
                                <div className="text-3xl font-bold text-blue-400 mb-2">
                                    {Math.round(analyticsData.completionRate)}%
                                </div>
                                <div className="text-white/70 text-sm">Completion Rate</div>
                            </div>
                        </div>
                    </div>

                    {/* Streak Heatmap */}
                    <StreakHeatmap
                        streakHistory={userProgress.streakHistory || {}}
                        currentStreak={userProgress.currentStreak || 0}
                        longestStreak={userProgress.longestStreak || 0}
                    />

                    {/* Quest Progress Chart */}
                    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
                        <h2 className="text-xl font-bold text-white mb-4">Quest Progress</h2>
                        <div className="space-y-4">
                            {analyticsData.questProgress.map((quest: any, index: number) => (
                                <div key={quest.title} className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <span className="text-white font-medium">{quest.title}</span>
                                        <span className="text-white/70 text-sm">
                                            {quest.completed ? '✅ Complete' : `${Math.round(quest.progress)}%`}
                                        </span>
                                    </div>
                                    <div className="w-full bg-white/20 rounded-full h-3">
                                        <div
                                            className={`h-3 rounded-full transition-all duration-300 ${quest.completed
                                                ? 'bg-green-500'
                                                : 'bg-gradient-to-r from-blue-500 to-purple-500'
                                                }`}
                                            style={{ width: `${quest.progress}%` }}
                                        />
                                    </div>
                                    <div className="text-white/60 text-xs">
                                        {quest.completed
                                            ? `Earned 1 heart by reaching ${quest.value} XP`
                                            : `${analyticsData.totalXp}/${quest.value} XP`
                                        }
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Next Goal */}
                    {analyticsData.nextHeartThreshold && (
                        <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
                            <h2 className="text-xl font-bold text-white mb-4">Next Goal</h2>
                            <div className="text-center">
                                <div className="text-4xl mb-2">🎯</div>
                                <div className="text-white font-medium mb-2">
                                    Next Heart at {analyticsData.nextHeartThreshold} XP
                                </div>
                                <div className="text-white/70 text-sm">
                                    {analyticsData.xpToNextHeart} XP remaining
                                </div>
                                <div className="w-full bg-white/20 rounded-full h-4 mt-4">
                                    <div
                                        className="h-4 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 transition-all duration-300"
                                        style={{
                                            width: `${((analyticsData.totalXp % analyticsData.nextHeartThreshold) / analyticsData.nextHeartThreshold) * 100}%`
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Achievement Summary */}
                    <div className="bg-white/10 backdrop-blur-xl rounded-xl p-6 border border-white/20">
                        <h2 className="text-xl font-bold text-white mb-4">Achievement Summary</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-3">
                                <h3 className="text-white font-medium">Milestones Reached</h3>
                                {HEART_XP_THRESHOLDS.map((threshold, index) => (
                                    <div key={threshold} className="flex items-center space-x-3">
                                        <div className={`w-3 h-3 rounded-full ${analyticsData.totalXp >= threshold ? 'bg-green-500' : 'bg-white/30'
                                            }`} />
                                        <span className={`text-sm ${analyticsData.totalXp >= threshold ? 'text-white' : 'text-white/50'
                                            }`}>
                                            {threshold} XP - Heart {index + 1}
                                        </span>
                                    </div>
                                ))}
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-white font-medium">Learning Stats</h3>
                                <div className="text-white/70 text-sm space-y-1">
                                    <div>📚 Active Course: {activeCourse.title}</div>
                                    <div>⭐ Current Hearts: {analyticsData.totalHearts}/5</div>
                                    <div>🏆 Quest Progress: {analyticsData.completedQuests}/{analyticsData.totalQuests}</div>
                                    <div>📈 Overall Progress: {Math.round(analyticsData.completionRate)}%</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </FeedWrapper>
    );
};
