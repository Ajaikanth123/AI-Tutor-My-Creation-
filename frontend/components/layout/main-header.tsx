"use client";

import { UserProgress } from "@/components/user-progress";

type Props = {
    userProgress: any;
};

export const MainHeader = ({ userProgress }: Props) => {
    if (!userProgress) return null;

    const activeCourse = userProgress.activeCourse || {
        title: "Course",
        imageSrc: "/learn.svg"
    };

    return (
        <div className="sticky top-0 z-50 hidden lg:block bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border px-4 py-2">
            <div className="mx-auto max-w-[1056px] flex items-center justify-between">
                <div className="flex items-center gap-x-3">
                    {/* Breadcrumb or Course Title could go here if we wanted */}
                </div>

                <div className="flex items-center gap-x-5">
                    <UserProgress
                        activeCourse={activeCourse}
                        hearts={userProgress.hearts}
                        points={userProgress.points}
                        coins={userProgress.coins}
                        hasActiveSubscription={false}
                        heartsLastUpdatedAt={userProgress.heartsLastUpdatedAt}
                    />

                </div>
            </div>
        </div>
    );
};
