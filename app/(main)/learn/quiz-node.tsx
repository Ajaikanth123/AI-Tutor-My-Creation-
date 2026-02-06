"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

type QuizNodeProps = {
  lessonId: number | string;
  index: number;
  locked?: boolean;
};

export const QuizNode = ({ lessonId, index, locked }: QuizNodeProps) => {
  const cycleLength = 8;
  const cycleIndex = index % cycleLength;

  let indentationLevel;
  if (cycleIndex <= 2) indentationLevel = cycleIndex;
  else if (cycleIndex <= 4) indentationLevel = 4 - cycleIndex;
  else if (cycleIndex <= 6) indentationLevel = 4 - cycleIndex;
  else indentationLevel = cycleIndex - 8;

  // Adjusted spacing for better alignment with LessonNode
  const rightPosition = indentationLevel * 60;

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
          marginTop: 24,
        }}
      >
        {/* Connector Lines */}
        {(() => {
          const prevLessonIndex = index - 1;
          const nextLessonIndex = index + 1;
          const prevCycleIndex = prevLessonIndex % cycleLength;
          const nextCycleIndex = nextLessonIndex % cycleLength;

          let prevIndent = 0;
          if (prevCycleIndex <= 2) prevIndent = prevCycleIndex;
          else if (prevCycleIndex <= 4) prevIndent = 4 - prevCycleIndex;
          else if (prevCycleIndex <= 6) prevIndent = 4 - prevCycleIndex;
          else prevIndent = prevCycleIndex - 8;

          let nextIndent = 0;
          if (nextCycleIndex <= 2) nextIndent = nextCycleIndex;
          else if (nextCycleIndex <= 4) nextIndent = 4 - nextCycleIndex;
          else if (nextCycleIndex <= 6) nextIndent = 4 - nextCycleIndex;
          else nextIndent = nextCycleIndex - 8;

          const prevOffset = (prevIndent - indentationLevel) * 60;
          const nextOffset = (nextIndent - indentationLevel) * 60;

          return (
            <>
              {/* Line going UP - touches bottom edge of star (35px from center) */}
              <svg
                className="absolute"
                style={{
                  left: "70px",
                  top: "-59px",
                  width: Math.abs(prevOffset) + 50,
                  height: "65px",
                  overflow: "visible",
                  pointerEvents: "none",
                }}
              >
                <line
                  x1="0"
                  y1="59"
                  x2={-prevOffset}
                  y2="0"
                  stroke={locked ? "rgba(156, 163, 175, 0.5)" : "#00ff88"}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>

              {/* Line going DOWN - touches top edge of star (35px from center) */}
              <svg
                className="absolute"
                style={{
                  left: "70px",
                  top: "60px",
                  width: Math.abs(nextOffset) + 50,
                  height: "65px",
                  overflow: "visible",
                  pointerEvents: "none",
                }}
              >
                <line
                  x1="0"
                  y1="0"
                  x2={-nextOffset}
                  y2="59"
                  stroke={locked ? "rgba(156, 163, 175, 0.5)" : "#00ff88"}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </>
          );
        })()}

        {/* Quiz Node */}
        <div
          className={cn(
            "rounded-full font-bold text-lg transition-all flex items-center justify-center",
            locked
              ? "opacity-40 cursor-not-allowed"
              : "hover:scale-105 cursor-pointer"
          )}
          style={{
            background: locked
              ? "rgba(200, 200, 220, 0.5)"
              : "linear-gradient(135deg, rgba(200, 150, 255, 0.95), rgba(255, 150, 220, 0.95))",
            backdropFilter: "blur(10px)",
            border: "3px solid rgba(0, 0, 0, 0.2)",
            boxShadow: locked
              ? "0 2px 8px rgba(0, 0, 0, 0.1)"
              : "0 6px 20px rgba(219, 39, 119, 0.5)",
            color: locked ? "#999" : "#000000",
            width: "140px",
            height: "60px",
            fontWeight: "900",
            letterSpacing: "0.5px",
          }}
        >
          QUIZ
        </div>
      </div>
    </Link>
  );
};
