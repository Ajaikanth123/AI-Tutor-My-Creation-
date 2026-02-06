import { redirect } from "next/navigation";
import { getUserProgress } from "@/db/queries-firebase";
import { AnalyticsClient } from "./analytics-client";

const AnalyticsPage = async () => {
  const userProgressData = getUserProgress();

  const [
    userProgress,
  ] = await Promise.all([
    userProgressData,
  ]);

  if (!userProgress || !userProgress.activeCourseId) {
    redirect("/courses");
  }

  return (
    <AnalyticsClient userProgress={userProgress} />
  );
};

export default AnalyticsPage;