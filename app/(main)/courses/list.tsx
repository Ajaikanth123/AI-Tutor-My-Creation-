"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";
import { useUserProgress } from "@/hooks/use-user-progress";
import { usePoints } from "@/hooks/use-points";
import { updateActiveCourse } from "@/actions/user-progress";

import { Card } from "./card";

type Course = {
  id: number | string;
  title: string;
  imageSrc: string;
};

type ListProps = {
  courses: Course[];
  activeCourseId?: number | string | null;
};

export const List = ({ courses, activeCourseId }: ListProps) => {
  const router = useRouter();
  const { user } = useAuth();
  const { updateUserProgress } = useUserProgress();
  const { earnPointsForAction } = usePoints();
  const [pending, startTransition] = useTransition();

  const onClick = (id: number | string) => {
    if (pending) return;
    if (!user) {
      toast.error("Please sign in to select a course.");
      return;
    }

    startTransition(async () => {
      try {
        // Update active course using Server Action
        await updateActiveCourse(id);

        // Award points if new course selected
        if (id !== activeCourseId) {
          await earnPointsForAction('course_select');
          toast.success("Course selected successfully!");
        }

        router.push("/learn");
        router.refresh();
      } catch (error) {
        console.error("Error selecting course:", error);
        toast.error("Something went wrong. Please try again.");
      }
    });
  };

  return (
    <div className="pt-6">
      {/* First row - 4 cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-4">
        {courses.slice(0, 4).map((course) => (
          <Card
            key={course.id}
            id={course.id}
            title={course.title}
            imageSrc={course.imageSrc}
            onClick={onClick}
            disabled={pending}
            isActive={course.id === activeCourseId}
          />
        ))}
      </div>
      {/* Second row - 2 cards centered */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="lg:col-start-2">
          {courses[4] && (
            <Card
              key={courses[4].id}
              id={courses[4].id}
              title={courses[4].title}
              imageSrc={courses[4].imageSrc}
              onClick={onClick}
              disabled={pending}
              isActive={courses[4].id === activeCourseId}
            />
          )}
        </div>
        <div>
          {courses[5] && (
            <Card
              key={courses[5].id}
              id={courses[5].id}
              title={courses[5].title}
              imageSrc={courses[5].imageSrc}
              onClick={onClick}
              disabled={pending}
              isActive={courses[5].id === activeCourseId}
            />
          )}
        </div>
      </div>
    </div>
  );
};
