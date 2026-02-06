import { MobileSidebar } from "./mobile-sidebar";
import { UserProgress } from "@/components/user-progress";
import { SriShanmughaLogo } from "@/components/sri-shanmugha-logo";

type Props = {
  userProgress: any;
}

export const MobileHeader = ({ userProgress }: Props) => {
  return (
    <nav
      className="fixed top-0 z-50 flex h-[50px] w-full items-center justify-between border-b border-white/20 bg-theme-primary/80 backdrop-blur-xl px-4 lg:hidden shadow-lg"
      style={{
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
      }}
    >
      <div className="flex items-center gap-x-4">
        <MobileSidebar />
        <SriShanmughaLogo size="sm" variant="icon-only" />
      </div>
      <div className="flex items-center gap-x-3 pr-2">
        {userProgress && (
          <UserProgress
            activeCourse={userProgress.activeCourse}
            hearts={userProgress.hearts}
            points={userProgress.points}
            coins={userProgress.coins}
            hasActiveSubscription={false}
            heartsLastUpdatedAt={userProgress.heartsLastUpdatedAt}
          />

        )}
      </div>
    </nav>
  );
};
