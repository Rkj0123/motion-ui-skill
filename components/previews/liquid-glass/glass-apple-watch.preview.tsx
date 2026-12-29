"use client";

import { GlassAppleWatch as AppleWatchMockupCard } from "@/components/liquid-glass/glass-apple-watch";

export function GlassAppleWatchPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <AppleWatchMockupCard />
    </div>
  );
}

export default GlassAppleWatchPreview;
