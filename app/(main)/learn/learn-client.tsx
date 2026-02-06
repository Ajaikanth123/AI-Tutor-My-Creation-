"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader } from "lucide-react";

import { FeedWrapper } from "@/components/feed-wrapper";
import { Promo } from "@/components/promo";
import { StickyWrapper } from "@/components/sticky-wrapper";
import { UserProgress } from "@/components/user-progress";
import { useAuth } from "@/contexts/AuthContext";

import { Header } from "./header";
import { Unit } from "./unit";

type Props = {
    userProgress: any;
    units: any[];
    courseProgress: any;
    lessonPercentage: number;
};



export const LearnClient = ({
    userProgress,
    units,
    courseProgress,
    lessonPercentage
}: Props) => {
    const router = useRouter();
    const { user, loading: authLoading } = useAuth();

    // Redirect if no active course
    useEffect(() => {
        if (!authLoading && user && !userProgress?.activeCourseId) {
            router.push("/courses");
        }
    }, [user, userProgress, authLoading, router]);

    if (authLoading) {
        return (
            <div className="flex h-full items-center justify-center">
                <Loader className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

    if (!user || !userProgress) {
        // Should be handled by server redirect or main layout, but failsafe
        return null;
    }

    const activeCourse = userProgress.activeCourse;

    // FIND THE ACTIVE LESSON
    let activeLesson = undefined;

    // Flatten units to find the active lesson object if we have an ID
    if (userProgress.activeLessonId) {
        for (const unit of units) {
            const found = unit.lessons?.find((l: any) => l.id === userProgress.activeLessonId);
            if (found) {
                activeLesson = found;
                break;
            }
        }
    }

    // Fallback to first lesson of first unit if no active lesson found (or just started)
    if (!activeLesson && units.length > 0 && units[0].lessons?.length > 0) {
        activeLesson = units[0].lessons[0];
    }

    const isPro = false; // TODO: Real subscription check

    const hasLessons = units.some(unit => unit.lessons && unit.lessons.length > 0);

    return (
        <FeedWrapper>
            <Header title={activeCourse?.title || "Course"} />
            {units.length > 0 && hasLessons ? (
                units.map((unit) => {
                    if (!unit.lessons || unit.lessons.length === 0) return null;

                    return (
                        <div key={unit.id} className="mb-10">
                            <Unit
                                id={unit.id}
                                order={unit.order}
                                description={unit.description}
                                title={unit.title}
                                lessons={unit.lessons}
                                activeLesson={activeLesson}
                                activeLessonPercentage={activeLesson?.completionPercentage || 0}
                            />
                        </div>
                    );
                })
            ) : (
                <div className="flex flex-col items-center justify-center py-20">
                    <h2 className="text-2xl font-bold text-neutral-800 dark:text-neutral-200 mb-4">Course Content Coming Soon!</h2>
                    <p className="text-lg text-muted-foreground">
                        {units.length === 0
                            ? "This course is being prepared. Please check back later."
                            : "Lessons are being added to this course. Please check back later."}
                    </p>
                </div>
            )}
        </FeedWrapper>
    );
};
