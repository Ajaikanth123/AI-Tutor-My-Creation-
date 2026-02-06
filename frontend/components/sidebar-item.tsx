"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { themeColors } from "@/config/theme";

type SidebarItemProps = {
  label: string;
  iconSrc: string;
  href: string;
};

export const SidebarItem = ({ label, iconSrc, href }: SidebarItemProps) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Button
      variant={isActive ? "sidebarOutline" : "sidebar"}
      className={cn(
        "h-[52px] justify-start sidebar-button",
        isActive && "sidebar-button-active"
      )}
      asChild
    >
      <Link href={href}>
        <Image
          src={iconSrc}
          alt={label}
          className={cn(
            "mr-5",
            iconSrc === "/analytics.svg" ? "analytics-icon" : "icon-glow"
          )}
          height={32}
          width={32}
        />
        <span
          className="sidebar-text"
          style={{
            ...themeColors.sidebarText,
            color: "white",
            display: 'inline-block',
            opacity: 1,
            visibility: 'visible'
          }}
        >
          {label}
        </span>
      </Link>
    </Button>
  );
};
