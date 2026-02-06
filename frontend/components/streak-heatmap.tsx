"use client";

import { useState, useMemo } from "react";
import { Flame, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface StreakHeatmapProps {
    streakHistory?: Record<string, boolean>; // date (YYYY-MM-DD) -> hasActivity
    currentStreak: number;
    longestStreak: number;
}

export function StreakHeatmap({ streakHistory = {}, currentStreak, longestStreak }: StreakHeatmapProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());

    const calendarData = useMemo(() => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();

        // Get first day of month and total days
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const totalDays = lastDay.getDate();
        const startDayOfWeek = firstDay.getDay(); // 0 = Sunday

        // Build calendar grid
        const weeks: Array<Array<{ date: number; dateStr: string; hasActivity: boolean; isCurrentMonth: boolean } | null>> = [];
        let currentWeek: Array<{ date: number; dateStr: string; hasActivity: boolean; isCurrentMonth: boolean } | null> = [];

        // Fill empty days before month starts
        for (let i = 0; i < startDayOfWeek; i++) {
            currentWeek.push(null);
        }

        // Fill actual days of month
        for (let day = 1; day <= totalDays; day++) {
            const date = new Date(year, month, day);
            const dateStr = date.toISOString().split('T')[0];

            currentWeek.push({
                date: day,
                dateStr,
                hasActivity: streakHistory[dateStr] || false,
                isCurrentMonth: true,
            });

            // If Saturday or last day, push week and start new one
            if (currentWeek.length === 7 || day === totalDays) {
                // Fill remaining days with null if needed
                while (currentWeek.length < 7) {
                    currentWeek.push(null);
                }
                weeks.push(currentWeek);
                currentWeek = [];
            }
        }

        return weeks;
    }, [currentMonth, streakHistory]);

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const dayLabels = ["S", "M", "T", "W", "T", "F", "S"];

    const currentMonthName = monthNames[currentMonth.getMonth()];
    const currentYear = currentMonth.getFullYear();

    const goToPreviousMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    };

    const goToNextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    };

    const goToToday = () => {
        setCurrentMonth(new Date());
    };

    return (
        <div className="rounded-xl border-2 border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-800/90 p-6 backdrop-blur-sm">
            {/* Header with Streak Stats */}
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-white">Learning Streak</h2>
                    <p className="text-white/60">Track your daily learning activity</p>
                </div>

                <div className="flex gap-4">
                    <div className="rounded-xl bg-orange-500/20 px-6 py-3 border border-orange-500/30">
                        <div className="flex items-center gap-2">
                            <Flame className="h-5 w-5 text-orange-500" />
                            <div>
                                <p className="text-sm text-orange-400/80">Current Streak</p>
                                <p className="text-2xl font-bold text-orange-400">{currentStreak} days</p>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl bg-purple-500/20 px-6 py-3 border border-purple-500/30">
                        <div className="flex items-center gap-2">
                            <Trophy className="h-5 w-5 text-purple-500" />
                            <div>
                                <p className="text-sm text-purple-400/80">Longest Streak</p>
                                <p className="text-2xl font-bold text-purple-400">{longestStreak} days</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Calendar Navigation */}
            <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold text-white">
                        {currentMonthName} {currentYear}
                    </h3>
                    <Button
                        onClick={goToToday}
                        variant="ghost"
                        size="sm"
                        className="text-xs text-blue-400 hover:text-blue-300 hover:bg-blue-500/10"
                    >
                        Today
                    </Button>
                </div>

                <div className="flex gap-2">
                    <Button
                        onClick={goToPreviousMonth}
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-white hover:bg-white/10"
                    >
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                        onClick={goToNextMonth}
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-white hover:bg-white/10"
                    >
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {/* Calendar Grid */}
            <div className="rounded-lg bg-slate-900/50 p-4">
                {/* Day labels */}
                <div className="grid grid-cols-7 gap-2 mb-2">
                    {dayLabels.map((day, index) => (
                        <div
                            key={index}
                            className="flex h-8 items-center justify-center text-sm font-medium text-white/40"
                        >
                            {day}
                        </div>
                    ))}
                </div>

                {/* Calendar weeks */}
                <div className="space-y-2">
                    {calendarData.map((week, weekIndex) => (
                        <div key={weekIndex} className="grid grid-cols-7 gap-2">
                            {week.map((day, dayIndex) => {
                                if (!day) {
                                    return <div key={dayIndex} className="h-10" />;
                                }

                                const isToday = day.dateStr === new Date().toISOString().split('T')[0];

                                return (
                                    <div
                                        key={dayIndex}
                                        className={`
                      group relative flex h-10 items-center justify-center rounded-lg text-sm font-medium transition-all
                      ${day.hasActivity
                                                ? 'bg-green-500/80 text-white hover:bg-green-400 shadow-lg shadow-green-500/20'
                                                : 'bg-white/5 text-white/60 hover:bg-white/10'
                                            }
                      ${isToday ? 'ring-2 ring-blue-400 ring-offset-2 ring-offset-slate-900' : ''}
                      cursor-pointer
                    `}
                                    >
                                        {day.date}

                                        {/* Tooltip */}
                                        <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-[99999]">
                                            <div className="relative bg-gray-900 rounded-lg px-3 py-2 text-xs text-white shadow-2xl whitespace-nowrap border border-white/10">
                                                <div className="font-semibold">{day.dateStr}</div>
                                                <div className="text-white/70">
                                                    {day.hasActivity ? "✓ Active" : "No activity"}
                                                </div>
                                                {/* Arrow */}
                                                <div className="absolute left-1/2 -translate-x-1/2 top-full">
                                                    <div className="border-[5px] border-transparent border-t-gray-900"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>

            {/* Legend */}
            <div className="mt-4 flex items-center justify-end gap-3 text-xs text-white/60">
                <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded bg-white/5" />
                    <span>No activity</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="h-4 w-4 rounded bg-green-500/80" />
                    <span>Active</span>
                </div>
            </div>
        </div>
    );
}

function Trophy({ className }: { className?: string }) {
    return (
        <svg
            className={className}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
            />
        </svg>
    );
}
