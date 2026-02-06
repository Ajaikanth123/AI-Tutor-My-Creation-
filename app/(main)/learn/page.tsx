import { redirect } from "next/navigation";
import { getUserProgress, getUnits, getCourseProgress, getLessonPercentage, getUserSubscription } from "@/db/queries-firebase";
import { LearnClient } from "./learn-client";

const LearnPage = async () => {
  const userProgressData = getUserProgress();
  const courseProgressData = getCourseProgress();
  const lessonPercentageData = getLessonPercentage("");
  const unitsData = getUnits();
  const userSubscriptionData = getUserSubscription();

  const [
    userProgress,
    units,
    courseProgress,
    lessonPercentage,
    userSubscription
  ] = await Promise.all([
    userProgressData,
    unitsData,
    courseProgressData,
    lessonPercentageData,
    userSubscriptionData
  ]);

  if (!userProgress || !userProgress.activeCourseId) {
    redirect("/courses");
  }

  if (!courseProgress) {
    redirect("/courses");
  }

  // TODO: Pass userSubscription to LearnClient for Promo/Quests logic if needed

  return (
    <LearnClient
      userProgress={userProgress}
      units={units}
      courseProgress={courseProgress}
      lessonPercentage={lessonPercentage}
    />
  );
};

export default LearnPage;
