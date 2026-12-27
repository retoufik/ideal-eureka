"use client";

import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "@/components/icons";
import { PremiumButton } from "@/components/premium-button";
import { Wordmark } from "@/components/wordmark";

export function SubHeader() {
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
        <div className="flex min-w-0 items-center gap-3 sm:gap-6">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Back
          </button>
          <Wordmark />
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden text-sm text-muted-foreground lg:inline">
            Free streaming
          </span>
          <PremiumButton className="hidden sm:inline-flex" />
        </div>
      </div>
    </header>
  );
}
