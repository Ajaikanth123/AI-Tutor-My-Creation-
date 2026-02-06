"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Loader, Trophy, Calendar, Clock, Zap, Coins as CoinsIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import { claimQuestReward } from "@/actions/quest-actions";
import { DAILY_QUESTS, WEEKLY_QUESTS, Quest } from "@/constants";

type QuestsClientProps = {
    userProgress: any;
    isPro: boolean;
};

export const QuestsClient = ({ userProgress, isPro }: QuestsClientProps) => {
    const { user } = useAuth();
    const [isPending, startTransition] = useTransition();
    const [activeTab, setActiveTab] = useState<"daily" | "weekly">("daily");

    // Rehydrate userProgress with updates (if we want real-time updates, we should probably pass a revalidate function or use the hook again on client but initialize with server data. 
    // For now, let's stick to server data as initial and use useUserProgress for updates if needed, OR just rely on server actions revalidating path.)
    // However, for immediate feedback on the UI without page reload, we might want local state updates.
    // Simpler approach: Just display data passed from server. revalidatePath in action will refresh page.

    const handleClaimQuest = (questId: string) => {
        if (!user) return;
        startTransition(() => {
            claimQuestReward(user.uid, questId)
                .then((result) => {
                    toast.success(`Quest completed! +${result.xpReward} XP earned! 🎉`);
                })
                .catch((error) => {
                    toast.error(error.message || "Failed to claim quest");
                });
        });
    };

    const renderQuest = (quest: Quest) => {
        // Use explicit property access based on quest type
        const questProgress = quest.type === "DAILY"
            ? (userProgress.dailyQuestProgress || {})
            : (userProgress.weeklyQuestProgress || {});

        const claimedQuests = quest.type === "DAILY"
            ? (userProgress.claimedDailyQuests || [])
            : (userProgress.claimedWeeklyQuests || []);

        const currentProgress = questProgress[quest.id] || 0;
        const isClaimed = claimedQuests.includes(quest.id);
        const isCompleted = currentProgress >= quest.requirement;
        const progressPercent = Math.min(100, (currentProgress / quest.requirement) * 100);

        return (
            <div
                key={quest.id}
                className={`group relative overflow-hidden rounded-xl border-2 p-6 transition-all ${isClaimed
                    ? "border-green-500 bg-green-500/10"
                    : isCompleted
                        ? "border-blue-500 bg-blue-500/10 shadow-lg shadow-blue-500/20"
                        : "border-border bg-card hover:border-slate-500"
                    }`}
            >
                {/* Glow effect for completed quests */}
                {isCompleted && !isClaimed && (
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl" />
                )}

                <div className="relative">
                    {/* Header */}
                    <div className="mb-4 flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 text-2xl">
                                {quest.icon}
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-white">{quest.title}</h3>
                                <p className="text-sm text-neutral-400">{quest.description}</p>
                            </div>
                        </div>

                        {/* Reward Badge */}
                        <div className="flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-amber-400">
                            <Zap className="h-4 w-4" />
                            <span className="font-bold">+{quest.xpReward} XP</span>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                        <div className="mb-2 flex justify-between text-sm">
                            <span className="text-neutral-400">
                                Progress: {currentProgress} / {quest.requirement}
                            </span>
                            <span className="font-bold text-white">{Math.round(progressPercent)}%</span>
                        </div>
                        <Progress value={progressPercent} className="h-3" />
                    </div>

                    {/* Action Button */}
                    <Button
                        onClick={() => handleClaimQuest(quest.id)}
                        disabled={!isCompleted || isClaimed || isPending}
                        className={`w-full ${isClaimed
                            ? "bg-green-600 hover:bg-green-600 text-white border-green-700 border-b-4 active:border-b-0"
                            : isCompleted
                                ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-700 border-b-4 active:border-b-0"
                                : "bg-slate-800 text-slate-500 border-slate-900 border-b-4 active:border-b-0"
                            }`}
                    >
                        {isClaimed ? (
                            <>✓ Claimed</>
                        ) : isCompleted ? (
                            <>Claim Reward</>
                        ) : (
                            <>In Progress</>
                        )}
                    </Button>
                </div>
            </div>
        );
    };

    return (
        <div className="flex flex-col gap-6 px-6 py-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white">Quests</h1>
                    <p className="text-neutral-400">Complete quests to earn XP and rewards</p>
                </div>

                {/* Stats */}
                <div className="flex gap-4">
                    <div className="rounded-xl bg-card border border-border px-6 py-3 shadow-sm">
                        <p className="text-sm text-neutral-400">Total XP</p>
                        <p className="text-2xl font-bold text-green-500">{userProgress.points || 0}</p>
                    </div>
                    <div className="rounded-xl bg-amber-500/10 px-6 py-3 border border-amber-500/20">
                        <p className="text-sm text-amber-400">Coins</p>
                        <p className="text-2xl font-bold text-amber-500">{userProgress.coins || 0}</p>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 rounded-xl bg-slate-900 border border-border p-2">
                <button
                    onClick={() => setActiveTab("daily")}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-6 py-3 font-bold transition-all ${activeTab === "daily"
                        ? "bg-blue-600 text-white shadow-sm border border-blue-500/50"
                        : "text-neutral-500 hover:text-white"
                        }`}
                >
                    <Calendar className="h-5 w-5" />
                    Daily Quests
                </button>
                <button
                    onClick={() => setActiveTab("weekly")}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-6 py-3 font-bold transition-all ${activeTab === "weekly"
                        ? "bg-purple-600 text-white shadow-sm border border-purple-500/50"
                        : "text-neutral-500 hover:text-white"
                        }`}
                >
                    <Trophy className="h-5 w-5" />
                    Weekly Quests
                </button>
            </div>

            {/* Quest Grid */}
            <div className="grid gap-4 md:grid-cols-2">
                {activeTab === "daily"
                    ? DAILY_QUESTS.map(renderQuest)
                    : WEEKLY_QUESTS.map(renderQuest)}
            </div>

            {/* Info Card */}
            <div className="rounded-xl border-2 border-border bg-card p-6 shadow-sm">
                <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-500/20 text-2xl text-blue-400">
                        💡
                    </div>
                    <div>
                        <h3 className="mb-2 text-lg font-bold text-white">How Quests Work</h3>
                        <ul className="space-y-1 text-sm text-neutral-400">
                            <li>• <strong>Daily Quests</strong> reset every 24 hours</li>
                            <li>• <strong>Weekly Quests</strong> reset every Monday</li>
                            <li>• Complete quests to earn <strong>XP rewards</strong></li>
                            <li>• Convert <strong>25 XP → 10 Coins</strong> in the Store</li>
                            <li>• Buy <strong>1 Heart for 10 Coins</strong> in the Store</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};
