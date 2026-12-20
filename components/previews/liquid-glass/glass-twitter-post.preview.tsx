"use client";

import { GlassTwitterPost as TwitterPostCard } from "@/components/liquid-glass/glass-twitter-post";

export function GlassTwitterPostPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <TwitterPostCard />
    </div>
  );
}

export default GlassTwitterPostPreview;
