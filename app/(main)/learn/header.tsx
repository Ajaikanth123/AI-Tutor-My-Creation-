import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

type HeaderProps = {
  title: string;
};

export const Header = ({ title }: HeaderProps) => {
  return (
    <div className="flex items-center justify-between mb-5 pb-3">
      <Link href="/courses">
        <Button
          size="sm"
          variant="ghost"
          className="border-border bg-white/5 hover:bg-white/10"
        >
          <ArrowLeft
            className="h-5 w-5 stroke-2 text-white"
          />
        </Button>
      </Link>

      <h1 className="text-lg font-bold text-white">
        {title}
      </h1>
      <div aria-hidden className="w-[52px]" />
    </div>
  );
};
