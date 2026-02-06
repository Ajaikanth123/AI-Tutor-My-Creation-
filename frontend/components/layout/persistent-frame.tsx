"use client";

import { cn } from "@/lib/utils";

interface PersistentFrameProps {
    leftZone: React.ReactNode;
    centerZone: React.ReactNode;
    rightZone?: React.ReactNode;
    className?: string;
}

export const PersistentFrame = ({
    leftZone,
    centerZone,
    rightZone,
    className,
}: PersistentFrameProps) => {
    return (
        <div className={cn("flex h-screen w-full overflow-hidden bg-background", className)}>
            {/* Left Zone: Context Strip (Navigation) */}
            <aside className="hidden w-[256px] flex-col border-r border-border lg:flex z-50">
                {leftZone}
            </aside>

            {/* Center Zone: Active Learning Space */}
            <main className="flex-1 overflow-y-auto scrollbar-hide relative">
                <div className="mx-auto h-full w-full max-w-[1056px]">
                    {centerZone}
                </div>
            </main>

            {/* Right Zone: Status & Resources */}
            {rightZone && (
                <aside className="hidden w-[368px] flex-col border-l border-border bg-card xl:flex z-50">
                    {rightZone}
                </aside>
            )}
        </div>
    );
};
