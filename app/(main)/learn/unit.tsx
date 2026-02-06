import { LessonButton } from "./lesson-button";
import { UnitBanner } from "./unit-banner";

type Lesson = {
  id: string; // Firebase string ID
  order: number;
  title: string;
  completed: boolean;
  completionPercentage?: number;
  xpEarned?: number;
  heartsEarned?: number;
};

type Unit = {
  id: string; // Firebase string ID
  order: number;
  title: string;
  description: string;
  lessons: Lesson[];
};

type UnitProps = {
  id: string | number; // Support both for compatibility
  order: number;
  title: string;
  description: string;
  lessons: Lesson[];
  activeLesson: Lesson | undefined;
  activeLessonPercentage: number;
};

export const Unit = ({
  title,
  description,
  lessons,
  activeLesson,
  activeLessonPercentage,
}: UnitProps) => {
  return (
    <>
      <UnitBanner title={title} description={description} />

      <div className="relative flex flex-col items-center">
        {lessons
          .filter((_, i) => {
            if (title === "Chapter 1: Problem Solving Techniques") return i !== 2;
            if (title === "Chapter 2: C Programming Basics") return i > 1;
            return true;
          })
          .map((lesson, i, arr) => {
            const isCurrent = lesson.id === activeLesson?.id;
            const isLocked = !lesson.completed && !isCurrent;

            return (
              <div key={lesson.id}>
                <LessonButton
                  id={lesson.id}
                  index={i}
                  totalCount={arr.length - 1}
                  current={isCurrent}
                  locked={isLocked}
                  percentage={isCurrent ? activeLessonPercentage : (lesson.completionPercentage || 0)}
                  order={lesson.order}
                  xpEarned={lesson.xpEarned || 0}
                  completed={lesson.completed}
                />
              </div>
            );
          })}
      </div>
    </>
  );
};
