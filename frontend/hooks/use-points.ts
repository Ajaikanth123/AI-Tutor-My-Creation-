"use client";

import { useUserProgress } from "./use-user-progress";
import { toast } from "sonner";

export const usePoints = () => {
  const { userProgress, updateUserProgress } = useUserProgress();

  const addPoints = async (points: number, reason?: string) => {
    if (!userProgress) return;

    const newPoints = userProgress.points + points;
    await updateUserProgress({ points: newPoints });
    
    if (reason) {
      toast.success(`+${points} XP - ${reason}`);
    } else {
      toast.success(`+${points} XP earned!`);
    }
  };

  const earnPointsForAction = async (action: 'lesson_start' | 'lesson_complete' | 'course_select' | 'daily_login') => {
    const pointsMap = {
      lesson_start: 5,
      lesson_complete: 20,
      course_select: 10,
      daily_login: 15,
    };

    const reasonMap = {
      lesson_start: 'Starting a lesson',
      lesson_complete: 'Completing a lesson',
      course_select: 'Selecting a course',
      daily_login: 'Daily login bonus',
    };

    await addPoints(pointsMap[action], reasonMap[action]);
  };

  return {
    addPoints,
    earnPointsForAction,
    currentPoints: userProgress?.points || 0,
  };
};