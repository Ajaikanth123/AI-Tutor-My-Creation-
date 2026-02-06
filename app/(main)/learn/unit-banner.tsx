import { NotebookText } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";

type UnitBannerProps = {
  title: string;
  description: string;
};

export const UnitBanner = ({ title, description }: UnitBannerProps) => {
  return (
    <div 
      className="flex w-full items-center justify-between rounded-xl p-5 text-white"
      style={{
        background: 'linear-gradient(135deg, rgba(219, 39, 119, 0.95), rgba(236, 72, 153, 0.95))',
        backdropFilter: 'blur(10px)',
        boxShadow: '0 8px 32px 0 rgba(219, 39, 119, 0.37)',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}
    >
      <div className="space-y-2.5">
        <h3 className="text-2xl font-bold" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>{title}</h3>
        <p className="text-lg" style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>{description}</p>
      </div>

      <Link href="/lesson">
        <Button
          size="lg"
          variant="secondary"
          className="hidden border-2 border-b-4 active:border-b-2 xl:flex"
        >
          <NotebookText className="mr-2" />
          Continue
        </Button>
      </Link>
    </div>
  );
};
