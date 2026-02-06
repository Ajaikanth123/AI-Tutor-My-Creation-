"use client";

import Image from "next/image";
import { useTransition } from "react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { MAX_HEARTS, GAME_CONFIG } from "@/constants";
import { refillHearts } from "@/actions/user-progress";
import { buyHint, buyRetryPass } from "@/actions/user-progress-extensions";

type Props = {
    userProgress: any; // Using any to match existing loose typing, refine if possible
};

export const Items = ({ userProgress }: Props) => {
    const { user } = useAuth();
    const [pending, startTransition] = useTransition();

    if (!user || !userProgress) {
        return null;
    }

    const heartsToRefill = Math.max(0, MAX_HEARTS - (userProgress.hearts || 0));
    const refillCost = heartsToRefill * GAME_CONFIG.hearts.costPerHeart;

    const onRefillHearts = () => {
        if (!user || pending || userProgress.hearts === MAX_HEARTS || userProgress.coins < refillCost) return;

        startTransition(() => {
            refillHearts(user.uid)
                .then(() => toast.success("Hearts refilled!"))
                .catch((err) => toast.error(err.message || "Something went wrong"));
        });
    };

    return (
        <div className="flex flex-col gap-8 px-6 pb-20">
            {/* Header Section */}
            <div className="flex flex-col items-center pt-8">
                <Image
                    src="/shop.svg"
                    alt="Store"
                    height={90}
                    width={90}
                    className="mb-4"
                />
                <h1 className="text-center text-2xl font-bold text-white">
                    Store
                </h1>
                <p className="text-center text-lg text-muted-foreground">
                    Spend your coins on cool stuff.
                </p>
            </div>

            {/* Items Grid */}
            <div className="grid w-full gap-4">
                {/* Refill Hearts Card */}
                <div className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/10 transition-colors shadow-lg">
                    <div className="flex items-center gap-x-4">
                        <div className="h-16 w-16 bg-rose-500/20 rounded-2xl flex items-center justify-center border border-rose-500/30">
                            <Image
                                src="/heart.svg"
                                alt="Heart"
                                height={40}
                                width={40}
                                className="drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]"
                            />
                        </div>
                        <div className="flex flex-col">
                            <p className="text-xl font-bold text-white">Refill Hearts</p>
                            <p className="text-sm text-white/50">
                                {userProgress.hearts === MAX_HEARTS
                                    ? "Hearts are full"
                                    : `Get ${heartsToRefill} hearts for ${refillCost} coins`}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <div className="text-xs font-semibold text-white/40 uppercase tracking-wider">Cost</div>
                        <Button
                            disabled={pending || userProgress.hearts === MAX_HEARTS || (userProgress.coins || 0) < refillCost}
                            onClick={onRefillHearts}
                            variant="secondary"
                            className="h-12 px-6 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-white border-none shadow-lg shadow-amber-500/20"
                        >
                            {userProgress.hearts === MAX_HEARTS ? (
                                "Full"
                            ) : (
                                <div className="flex items-center gap-x-2">
                                    <div className="h-4 w-4 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                                    <span className="font-bold text-lg">{refillCost}</span>
                                </div>
                            )}
                        </Button>
                    </div>
                </div>

                {/* Hint Card */}
                <div className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/10 transition-colors shadow-lg">
                    <div className="flex items-center gap-x-4">
                        <div className="h-16 w-16 bg-blue-500/20 rounded-2xl flex items-center justify-center border border-blue-500/30">
                            <Image
                                src="/points.svg"

                                // Previous code used /zap.svg. I'll stick to it.
                                alt="Hint"
                                height={40}
                                width={40}
                                className="drop-shadow-[0_0_8px_rgba(59,130,246,0.6)]"
                            />
                        </div>
                        <div className="flex flex-col">
                            <p className="text-xl font-bold text-white">Hint</p>
                            <p className="text-sm text-white/50">Get help during quizzes (Owned: {userProgress.hints || 0})</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <div className="text-xs font-semibold text-white/40 uppercase tracking-wider">Cost</div>
                        <Button
                            disabled={pending || userProgress.coins < GAME_CONFIG.store.hint.cost}
                            onClick={() => {
                                startTransition(() => {
                                    buyHint(user.uid)
                                        .then(() => toast.success("Hint purchased!"))
                                        .catch((err) => toast.error(err.message));
                                });
                            }}
                            variant="secondary"
                            className="h-12 px-6 bg-gradient-to-r from-blue-400 to-cyan-500 hover:from-blue-500 hover:to-cyan-600 text-white border-none shadow-lg shadow-blue-500/20"
                        >
                            <div className="flex items-center gap-x-2">
                                <div className="h-4 w-4 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                                <span className="font-bold text-lg">{GAME_CONFIG.store.hint.cost}</span>
                            </div>
                        </Button>
                    </div>
                </div>

                {/* Retry Pass Card */}
                <div className="flex items-center justify-between p-4 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:bg-white/10 transition-colors shadow-lg">
                    <div className="flex items-center gap-x-4">
                        <div className="h-16 w-16 bg-purple-500/20 rounded-2xl flex items-center justify-center border border-purple-500/30">
                            <Image
                                src="/unlimited.svg"
                                alt="Retry Pass"
                                height={40}
                                width={40}
                                className="drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]"
                            />
                        </div>
                        <div className="flex flex-col">
                            <p className="text-xl font-bold text-white">Retry Pass</p>
                            <p className="text-sm text-white/50">Retry a failed quiz immediately (Owned: {userProgress.retryPasses || 0})</p>
                        </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                        <div className="text-xs font-semibold text-white/40 uppercase tracking-wider">Cost</div>
                        <Button
                            disabled={pending || userProgress.coins < GAME_CONFIG.store.retryPass.cost}
                            onClick={() => {
                                startTransition(() => {
                                    buyRetryPass(user.uid)
                                        .then(() => toast.success("Retry Pass purchased!"))
                                        .catch((err) => toast.error(err.message));
                                });
                            }}
                            variant="secondary"
                            className="h-12 px-6 bg-gradient-to-r from-purple-400 to-pink-500 hover:from-purple-500 hover:to-pink-600 text-white border-none shadow-lg shadow-purple-500/20"
                        >
                            <div className="flex items-center gap-x-2">
                                <div className="h-4 w-4 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                                <span className="font-bold text-lg">{GAME_CONFIG.store.retryPass.cost}</span>
                            </div>
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
