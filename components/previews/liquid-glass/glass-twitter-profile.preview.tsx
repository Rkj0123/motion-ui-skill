"use client";

import { GlassTwitterProfile as TwitterProfileCard } from "@/components/liquid-glass/glass-twitter-profile";

export function GlassTwitterProfilePreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <TwitterProfileCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassTwitterProfilePreview;
