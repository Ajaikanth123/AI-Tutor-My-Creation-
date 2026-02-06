"use client";

import { Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

export default function MarketingPage() {
  const { user, loading } = useAuth();

  return (
    <div className="mx-auto flex w-full max-w-[988px] flex-1 flex-col items-center justify-center gap-2 p-4 lg:flex-row lg:gap-12">
      <div className="relative mb-8 h-[240px] w-[240px] lg:mb-0 lg:h-[424px] lg:w-[424px]">
        <Image src="/hero.svg" alt="Hero" fill />
      </div>

      <div className="flex flex-col items-center gap-y-8">
        <h1
          className="max-w-[480px] text-center text-xl font-bold lg:text-3xl"
          style={{ color: '#F8F8FF', textShadow: '0 0 10px rgba(0, 0, 0, 0.5), 0 2px 6px rgba(0, 0, 0, 0.4)' }}
        >
          Experience magical AI-powered learning with Sri Shanmugha Educational Institutions.
        </h1>

        <div className="flex w-full max-w-[330px] flex-col items-center gap-y-3">
          {loading ? (
            <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
          ) : (
            <>
              {!user ? (
                <>
                  <Link href="/sign-up">
                    <Button size="lg" variant="secondary" className="w-full whitespace-normal h-auto py-3">
                      ✨ Start Learning with AI Tutor
                    </Button>
                  </Link>

                  <Link href="/sign-in">
                    <Button size="lg" variant="primaryOutline" className="w-full whitespace-normal h-auto py-3">
                      🌟 I already have an account
                    </Button>
                  </Link>
                </>
              ) : (
                <Button size="lg" variant="secondary" className="w-full" asChild>
                  <Link href="/courses">Continue Learning</Link>
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
