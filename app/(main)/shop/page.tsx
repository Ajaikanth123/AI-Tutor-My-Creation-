"use client";

import Image from "next/image";
import { Loader } from "lucide-react";

import { useAuth } from "@/contexts/AuthContext";
import { useUserProgress } from "@/hooks/use-user-progress";

import { Items } from "./items";

const ShopPage = () => {
  const { user, loading: authLoading } = useAuth();
  const { userProgress, loading: progressLoading } = useUserProgress();

  if (authLoading || progressLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const isPro = false;

  return (
    <div className="flex justify-center px-6 py-8">
      <div className="w-full max-w-6xl">
        <div className="flex w-full flex-col items-center">
          <Image
            src="/material.svg"
            alt="Material"
            height={90}
            width={90}
            style={{ filter: "drop-shadow(0 0 8px rgba(255, 255, 255, 0.5))" }}
          />

          <h1 className="my-6 text-center text-2xl font-bold text-white">
            Learning Materials
          </h1>
          <p className="mb-8 text-center text-lg text-neutral-400">
            Download course materials and study resources
          </p>

          <Items
            hearts={userProgress?.hearts || 5}
            points={userProgress?.points || 0}
            hasActiveSubscription={isPro}
          />
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
