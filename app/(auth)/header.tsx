"use client";
import { useState } from "react";

import { Loader } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { SriShanmughaLogo } from "@/components/sri-shanmugha-logo";
import { useAuth } from "@/contexts/AuthContext";
import { links } from "@/config";
import { cn } from "@/lib/utils";

export const Header = () => {
  const { user, loading } = useAuth();

  return (
    <>
      <header
        className={cn(
          "h-16 w-full bg-[#111827] border-b border-gray-800 px-6 fixed top-0 z-50 transition-all",
          "mt-0"
        )}
      >
        <div className="mx-auto flex h-full items-center justify-between max-w-7xl">
          <div className="flex items-center">
            <SriShanmughaLogo size="sm" href="/" />
          </div>

          <div className="flex items-center gap-x-6">
            {loading ? (
              <Loader className="h-4 w-4 animate-spin text-gray-400" />
            ) : (
              <>
                {!user && (
                  <Link href="/sign-in">
                    <Button
                      variant="ghost"
                      className="text-gray-300 hover:text-white hover:bg-white/10 font-bold uppercase tracking-widest text-xs"
                    >
                      Login
                    </Button>
                  </Link>
                )}

                <Link
                  href={links.sourceCode}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <Image
                    src="/github.svg"
                    alt="Source Code"
                    height={20}
                    width={20}
                    className="invert brightness-0"
                  />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>
      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-16" />
    </>
  );
};