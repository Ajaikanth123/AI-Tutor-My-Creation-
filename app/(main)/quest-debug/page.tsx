"use client";

import { useUserProgress } from "@/hooks/use-user-progress";
import { useAuth } from "@/contexts/AuthContext";
import { QUESTS } from "@/constants";

export default function QuestDebugPage() {
    const { user } = useAuth();
    const { userProgress } = useUserProgress();

    if (!user) {
        return <div className="p-8 text-white">Please sign in to view quest debug info</div>;
    }

    if (!userProgress) {
        return <div className="p-8 text-white">Loading user progress...</div>;
    }

    const currentPoints = Number(userProgress.points || 0);
    const claimedQuests = userProgress.claimedQuests || [];

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">🐛 Quest Debug Info</h1>

            {/* Current Stats */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
                <h2 className="text-2xl font-bold text-white mb-4">Your Current Stats</h2>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-blue-500/20 p-4 rounded-lg">
                        <p className="text-white/70 text-sm">Total XP (Points)</p>
                        <p className="text-3xl font-bold text-white">{currentPoints}</p>
                    </div>
                    <div className="bg-green-500/20 p-4 rounded-lg">
                        <p className="text-white/70 text-sm">Total Coins</p>
                        <p className="text-3xl font-bold text-white">{userProgress.coins || 0}</p>
                    </div>
                    <div className="bg-purple-500/20 p-4 rounded-lg">
                        <p className="text-white/70 text-sm">Hearts</p>
                        <p className="text-3xl font-bold text-white">{userProgress.hearts || 0}</p>
                    </div>
                    <div className="bg-amber-500/20 p-4 rounded-lg">
                        <p className="text-white/70 text-sm">Claimed Quests</p>
                        <p className="text-3xl font-bold text-white">{claimedQuests.length}</p>
                    </div>
                </div>
            </div>

            {/* Quest Status */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Quest Status</h2>
                <div className="space-y-3">
                    {QUESTS.map((quest) => {
                        const isCompleted = currentPoints >= quest.value;
                        const isClaimed = claimedQuests.includes(quest.title);
                        const progress = Math.min(100, (currentPoints / quest.value) * 100);

                        return (
                            <div
                                key={quest.title}
                                className={`p-4 rounded-lg border-2 ${isClaimed
                                        ? "bg-green-500/20 border-green-500"
                                        : isCompleted
                                            ? "bg-blue-500/20 border-blue-500"
                                            : "bg-white/5 border-white/20"
                                    }`}
                            >
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="text-lg font-bold text-white">{quest.title}</h3>
                                    <div className="flex gap-2 items-center">
                                        <span className="text-amber-400 font-bold">+{quest.coinReward} coins</span>
                                        {isClaimed && (
                                            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                                                ✓ CLAIMED
                                            </span>
                                        )}
                                        {!isClaimed && isCompleted && (
                                            <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                                                ⭐ READY
                                            </span>
                                        )}
                                        {!isCompleted && (
                                            <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-bold">
                                                🔒 LOCKED
                                            </span>
                                        )}
                                    </div>
                                </div>

                                {/* Progress Bar */}
                                <div className="bg-white/10 rounded-full h-3 overflow-hidden">
                                    <div
                                        className={`h-full transition-all ${isCompleted ? "bg-blue-500" : "bg-white/30"
                                            }`}
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>

                                <div className="flex justify-between mt-2 text-sm">
                                    <span className="text-white/70">
                                        {currentPoints} / {quest.value} XP
                                    </span>
                                    <span className="text-white/70">{Math.round(progress)}%</span>
                                </div>

                                {/* Debug Info */}
                                <div className="mt-3 pt-3 border-t border-white/10 text-xs text-white/50 font-mono">
                                    <p>Required: {quest.value} XP</p>
                                    <p>Your Points: {currentPoints} XP</p>
                                    <p>Difference: {currentPoints - quest.value} XP</p>
                                    <p>Can Claim: {isCompleted && !isClaimed ? "YES ✅" : "NO ❌"}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Raw Data */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mt-6">
                <h2 className="text-2xl font-bold text-white mb-4">Raw Firebase Data</h2>
                <pre className="bg-black/30 p-4 rounded-lg text-white text-xs overflow-auto">
                    {JSON.stringify(userProgress, null, 2)}
                </pre>
            </div>
        </div>
    );
}
