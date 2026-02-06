"use client";

import { useEffect, useState } from "react";
import { Timer } from "lucide-react";

type HeartTimerProps = {
    heartsLastUpdatedAt?: string;
};

export const HeartTimer = ({ heartsLastUpdatedAt }: HeartTimerProps) => {
    const [timeLeft, setTimeLeft] = useState<string>("");

    useEffect(() => {
        if (!heartsLastUpdatedAt) {
            setTimeLeft("");
            return;
        }

        const interval = setInterval(() => {
            const lastUpdate = new Date(heartsLastUpdatedAt).getTime();
            const now = Date.now();
            const oneHour = 60 * 60 * 1000;
            const nextRecovery = lastUpdate + oneHour;
            const remaining = nextRecovery - now;

            if (remaining <= 0) {
                setTimeLeft("");
                clearInterval(interval);
                return;
            }

            const minutes = Math.floor((remaining % oneHour) / (60 * 1000));
            const seconds = Math.floor((remaining % (60 * 1000)) / 1000);

            setTimeLeft(`${minutes}:${seconds.toString().padStart(2, "0")}`);
        }, 1000);

        return () => clearInterval(interval);
    }, [heartsLastUpdatedAt]);

    if (!timeLeft) return null;

    return (
        <div className="flex items-center gap-x-1 text-xs font-medium text-muted-foreground animate-pulse ml-1">
            <Timer className="h-3 w-3" />
            <span>{timeLeft}</span>
        </div>
    );
};
