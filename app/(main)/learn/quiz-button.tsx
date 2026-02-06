"use client";

import { HelpCircle } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type QuizButtonProps = {
  lessonId: number | string;
  index: number;
  totalCount: number;
  locked?: boolean;
  lessonTitle: string;
};

export const QuizButton = ({
  lessonId,
  index,
  totalCount,
  locked,
  lessonTitle,
}: QuizButtonProps) => {
  const cycleLength = 8;
  const cycleIndex = index % cycleLength;

  let indentationLevel;

  if (cycleIndex <= 2) indentationLevel = cycleIndex;
  else if (cycleIndex <= 4) indentationLevel = 4 - cycleIndex;
  else if (cycleIndex <= 6) indentationLevel = 4 - cycleIndex;
  else indentationLevel = cycleIndex - 8;

  const rightPosition = indentationLevel * 40;

  const isFirst = index === 0;

  const href = locked ? "#" : `/quiz/${lessonId}`;

  return (
    <Link
      href={href}
      aria-disabled={locked}
      style={{ pointerEvents: locked ? "none" : "auto" }}
    >
      <div
        className="relative"
        style={{
          right: `${rightPosition}px`,
          marginTop: isFirst ? 60 : 24,
        }}
      >
        <div className="relative">
          {!locked && (
            <div className="absolute -top-6 left-2.5 z-10 rounded-xl border-2 bg-gradient-to-r from-purple-500 to-pink-500 px-3 py-2.5 font-bold uppercase tracking-wide text-white text-xs shadow-lg">
              Quiz
              <div
                className="absolute -bottom-2 left-1/2 h-0 w-0 -translate-x-1/2 transform border-x-8 border-t-8 border-x-transparent border-t-purple-500"
                aria-hidden
              />
            </div>
          )}
          <Button
            size="rounded"
            variant={locked ? "locked" : "secondary"}
            className={cn(
              "h-[70px] w-[70px] border-b-8",
              !locked && "bg-gradient-to-br from-purple-400 to-pink-400 hover:from-purple-500 hover:to-pink-500 border-purple-600"
            )}
          >
            <HelpCircle
              className={cn(
                "h-10 w-10",
                locked
                  ? "fill-neutral-400 stroke-neutral-400 text-neutral-400"
                  : "stroke-white text-white stroke-[3]"
              )}
            />
          </Button>
        </div>
      </div>
    </Link>
  );
};
