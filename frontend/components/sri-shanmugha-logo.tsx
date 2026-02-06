import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { themeColors } from "@/config/theme";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "full" | "icon-only" | "text-only";
  className?: string;
  showText?: boolean;
  href?: string;
}

const sizeConfig = {
  sm: { width: 32, height: 32, textSize: "text-sm", subtextSize: "text-xs" },
  md: { width: 40, height: 40, textSize: "text-lg", subtextSize: "text-xs" },
  lg: { width: 50, height: 50, textSize: "text-xl", subtextSize: "text-sm" },
  xl: { width: 60, height: 60, textSize: "text-2xl", subtextSize: "text-sm" },
};

export const SriShanmughaLogo = ({
  size = "md",
  variant = "full",
  className,
  showText = true,
  href = "/",
}: LogoProps) => {
  const { width, height, textSize, subtextSize } = sizeConfig[size];

  const LogoContent = () => (
    <div className={cn("flex items-center gap-x-2", className)}>
      {variant !== "text-only" && (
        <div className="relative">
          <Image
            src="/sri-shanmugha-mainlogo.svg.webp"
            alt="Sri Shanmugha Educational Institutions"
            width={width}
            height={height}
            priority
            className="object-contain icon-glow"
          />
        </div>
      )}

      {variant !== "icon-only" && showText && (
        <div className="text-left">
          <h1
            className={cn(
              "font-bold text-white",
              textSize
            )}
            style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
          >
            SRI SHANMUGHA
          </h1>
          <p
            className={cn("font-semibold leading-tight text-white/70", subtextSize)}
            style={{ textShadow: "0 1px 2px rgba(0, 0, 0, 0.3)" }}
          >
            EDUCATIONAL INSTITUTIONS
          </p>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="flex items-center">
        <LogoContent />
      </Link>
    );
  }

  return <LogoContent />;
};