"use client";

import { useTransition } from "react";
import { Loader } from "lucide-react";
import { UserProgress } from "@/components/user-progress";
import { Promo } from "@/components/promo";
type Props = {
    userProgress: any; // Type strictly if possible, using 'any' to avoid circular dep for now
};

export const StatusStrip = ({ userProgress }: Props) => {
    // If no data yet (e.g. loading or error), handle gracefully
    if (!userProgress) {
        return (
            <div className="flex h-full items-center justify-center">
                <Loader className="h-4 w-4 animate-spin text-muted-foreground" />
            </div>
        );
    }

    const activeCourse = userProgress.activeCourse || {
        title: "Course",
        imageSrc: "/learn.svg"
    };

    return (
        <div className="flex flex-col gap-y-4 p-6">
            <UserProgress
                activeCourse={activeCourse as any}
                hearts={userProgress.hearts}
                points={userProgress.points}
                coins={userProgress.coins}
                hasActiveSubscription={false}
            />
            {/* Promo logic could leverage userProgress.hasActiveSubscription */}
            <Promo />
        </div>
    );
}
