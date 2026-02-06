import { useCallback } from "react";

import Image from "next/image";
import { useAudio, useKey } from "react-use";

import { challenges } from "@/db/schema";
import { cn } from "@/lib/utils";

type CardProps = {
  id: number;
  text: string;
  imageSrc: string | null;
  audioSrc: string | null;
  shortcut: string;
  selected?: boolean;
  onClick: () => void;
  status?: "correct" | "wrong" | "none";
  disabled?: boolean;
  type: (typeof challenges.$inferSelect)["type"];
};

export const Card = ({
  text,
  imageSrc,
  audioSrc,
  shortcut,
  selected,
  onClick,
  status,
  disabled,
  type,
}: CardProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [audio, _, controls] = useAudio({ src: audioSrc || "" });

  const handleClick = useCallback(() => {
    if (disabled) return;

    void controls.play();
    onClick();
  }, [disabled, onClick, controls]);

  useKey(shortcut, handleClick, {}, [handleClick]);

  return (
    <div
      onClick={handleClick}
      className={cn(
        "h-full cursor-pointer rounded-xl border-2 border-border border-b-4 bg-card p-4 hover:bg-white/10 active:border-b-2 lg:p-6",
        selected && "border-sky-500 bg-sky-500/20 hover:bg-sky-500/30",
        selected &&
        status === "correct" &&
        "border-green-500 bg-green-500/20 hover:bg-green-500/30",
        selected &&
        status === "wrong" &&
        "border-rose-500 bg-rose-500/20 hover:bg-rose-500/30",
        disabled && "pointer-events-none hover:bg-transparent opacity-50",
        type === "ASSIST" && "w-full lg:p-3"
      )}
    >
      {audio}
      {imageSrc && (
        <div className="relative mb-4 aspect-square max-h-[80px] w-full lg:max-h-[150px]">
          <Image src={imageSrc} fill alt={text} />
        </div>
      )}

      <div
        className={cn(
          "flex items-center justify-between",
          type === "ASSIST" && "flex-row-reverse"
        )}
      >
        {type === "ASSIST" && <div aria-hidden />}
        <p
          className={cn(
            "text-sm text-neutral-200 lg:text-base",
            selected && "text-sky-300",
            selected && status === "correct" && "text-green-300",
            selected && status === "wrong" && "text-rose-300"
          )}
        >
          {text}
        </p>

        <div
          className={cn(
            "flex h-[20px] w-[20px] items-center justify-center rounded-lg border-2 text-xs font-semibold text-neutral-400 lg:h-[30px] lg:w-[30px] lg:text-[15px]",
            selected && "border-sky-500 text-sky-300",
            selected &&
            status === "correct" &&
            "border-green-500 text-green-300",
            selected && status === "wrong" && "border-rose-500 text-rose-300"
          )}
        >
          {shortcut}
        </div>
      </div>
    </div>
  );
};
