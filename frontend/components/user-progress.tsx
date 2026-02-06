import { InfinityIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { MAX_HEARTS } from "@/constants";

import { HeartTimer } from "@/components/heart-timer";

type UserProgressProps = {
  activeCourse: any;
  hearts: number;
  points: number;
  coins: number;
  hasActiveSubscription: boolean;
  heartsLastUpdatedAt?: string;
};

export const UserProgress = ({
  activeCourse,
  hearts,
  points,
  coins,
  hasActiveSubscription,
  heartsLastUpdatedAt,
}: UserProgressProps) => {

  return (
    <div className="flex w-full items-center justify-between gap-x-2">
      <Link href="/courses">
        <Button variant="ghost">
          {activeCourse ? (
            <Image
              src={activeCourse.imageSrc}
              alt={activeCourse.title}
              className="rounded-md border"
              width={32}
              height={32}
            />
          ) : (
            <div className="h-8 w-8 rounded-md border bg-slate-200" />
          )}
        </Button>
      </Link>

      <Link href="/leaderboard">
        <Button variant="ghost" className="text-orange-500 font-bold">
          <Image
            src="/points.svg"
            height={28}
            width={28}
            alt="Points"
            className="mr-2"
          />
          {points}
        </Button>
      </Link>

      <Link href="/store">
        <Button variant="ghost" className="text-amber-500 font-bold">
          <div className="flex items-center">
            <div className="h-5 w-5 rounded-full bg-amber-400 mr-2" />
            <span className="font-bold">{coins || 0}</span>
          </div>
        </Button>
      </Link>

      <Link href="/store">
        <Button variant="ghost" className="text-rose-500 font-bold">
          <div className="flex items-center gap-1">
            <div className="flex gap-1">
              {Array.from({ length: MAX_HEARTS }, (_, index) => (
                <Image
                  key={index}
                  src="/heart.svg"
                  height={22}
                  width={22}
                  alt="Heart"
                  className={index >= hearts ? "grayscale opacity-50" : ""}
                />
              ))}
            </div>
            {!hasActiveSubscription && hearts < MAX_HEARTS && (
              <HeartTimer heartsLastUpdatedAt={heartsLastUpdatedAt} />
            )}
          </div>
        </Button>
      </Link>

    </div>
  );
};
