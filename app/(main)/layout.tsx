import type { PropsWithChildren } from "react";
import { getUserProgress } from "@/db/queries-firebase";
import { PersistentFrame } from "@/components/layout/persistent-frame";
import { MainHeader } from "@/components/layout/main-header";
import { MobileHeader } from "@/components/mobile-header";
import { Sidebar } from "@/components/sidebar";
import { ProtectedRoute } from "@/components/protected-route";
import { FloatingChatbot } from "@/components/floating-chatbot";

const MainLayout = async ({ children }: PropsWithChildren) => {
  const userProgressData = getUserProgress();
  const [userProgress] = await Promise.all([userProgressData]);

  return (
    <ProtectedRoute>
      <PersistentFrame
        leftZone={<Sidebar className="hidden lg:flex" />}
        centerZone={
          <div className="flex flex-col">
            <MainHeader userProgress={userProgress} />
            <div className="pt-6 lg:pt-0">
              {children}
            </div>
          </div>
        }
      />
      <div className="lg:hidden">
        <MobileHeader userProgress={userProgress} />
      </div>
      <FloatingChatbot />
    </ProtectedRoute>
  );
};

export default MainLayout;

