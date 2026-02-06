import type { PropsWithChildren } from "react";
import { FloatingChatbot } from "@/components/floating-chatbot";

const LessonLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex h-full flex-col bg-background">
      <div className="flex h-full w-full flex-col">{children}</div>
      <FloatingChatbot />
    </div>
  );
};



export default LessonLayout;
