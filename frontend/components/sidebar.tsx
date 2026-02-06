"use client";

import { cn } from "@/lib/utils";

import { SidebarItem } from "@/components/sidebar-item";
import { SriShanmughaLogo } from "@/components/sri-shanmugha-logo";

type SidebarProps = {
  className?: string;
};

export const Sidebar = ({ className }: SidebarProps) => {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col border-r-2 sidebar-glass",
        className
      )}
    >
      <div className="pt-8 pl-6">
        <SriShanmughaLogo />
      </div>

      <div className="flex flex-1 flex-col gap-y-2 p-4">
        <SidebarItem label="Courses" href="/courses" iconSrc="/sri-shanmugha-icon.svg" />
        <SidebarItem label="Learn" href="/learn" iconSrc="/learn.svg" />
        <SidebarItem
          label="Leaderboard"
          href="/leaderboard"
          iconSrc="/leaderboard.svg"
        />
        <SidebarItem label="Quests" href="/quests" iconSrc="/quests.svg" />
        <SidebarItem label="Store" href="/store" iconSrc="/shop.svg" />
        <SidebarItem label="Study Material" href="/shop" iconSrc="/material.svg" />
        <SidebarItem label="Analytics" href="/analytics" iconSrc="/analytics.svg" />
        <SidebarItem label="Settings" href="/settings" iconSrc="/learn.svg" />
      </div>


    </div>
  );
};
