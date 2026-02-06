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
  const { user, loading, logout } = useAuth();

  return (
    <>
      <header
        className={cn(
          "h-20 w-full px-4 border-b border-slate-200 bg-white/40 backdrop-blur-md",
          "mt-0"
        )}
      >
        <div className="mx-auto flex h-full items-center justify-between lg:max-w-screen-lg">
          <div className="flex items-center lg:hidden">
            <SriShanmughaLogo size="md" href="/" />
          </div>
          <div className="hidden items-center lg:flex">
            <SriShanmughaLogo size="lg" href="/" />
          </div>

          <div className="flex gap-x-3">
            {loading ? (
              <Loader className="h-5 w-5 animate-spin text-muted-foreground" />
            ) : (
              <>
                {user ? (
                  <div className="flex items-center gap-x-3">
                    <div className="flex items-center gap-x-2">
                      {user.photoURL && (
                        <img
                          src={user.photoURL}
                          alt="Profile"
                          className="h-8 w-8 rounded-full"
                        />
                      )}
                      <span className="text-sm text-neutral-800">
                        {user.displayName || user.email}
                      </span>
                    </div>
                    <Button size="sm" variant="ghost" onClick={logout}>
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Link href="/sign-in">
                    <Button size="lg" variant="ghost">
                      Login
                    </Button>
                  </Link>
                )}


              </>
            )}
          </div>
        </div>
      </header>
    </>
  );
};
