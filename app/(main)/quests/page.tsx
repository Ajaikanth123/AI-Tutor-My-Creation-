import { redirect } from "next/navigation";

import { getUserProgress, getUserSubscription } from "@/db/queries-firebase";
import { QuestsClient } from "./quests-client";

const QuestsPage = async () => {
  const userProgressData = getUserProgress();
  const userSubscriptionData = getUserSubscription();

  const [
    userProgress,
    userSubscription,
  ] = await Promise.all([
    userProgressData,
    userSubscriptionData,
  ]);

  if (!userProgress || !userProgress.activeCourseId) {
    redirect("/courses");
  }

  const isPro = !!userSubscription?.isActive;

  return (
    <QuestsClient
      userProgress={userProgress}
      isPro={isPro}
    />
  );
};

export default QuestsPage;
