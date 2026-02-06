"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const [displayChildren, setDisplayChildren] = useState(children);
  const [transitionStage, setTransitionStage] = useState("fadeIn");

  useEffect(() => {
    setTransitionStage("fadeOut");
  }, [pathname]);

  useEffect(() => {
    if (transitionStage === "fadeOut") {
      const timeout = setTimeout(() => {
        setDisplayChildren(children);
        setTransitionStage("fadeIn");
      }, 150);

      return () => clearTimeout(timeout);
    }
  }, [transitionStage, children]);

  return (
    <div
      className={`page-transition ${transitionStage}`}
      style={{
        animation: transitionStage === "fadeOut" 
          ? "fadeOut 0.15s ease-in-out" 
          : "fadeIn 0.3s ease-in-out"
      }}
    >
      {displayChildren}
    </div>
  );
};
