"use client";

import { GlassSlowLivingPolaroid as SlowLivingPolaroidCard } from "@/components/liquid-glass/glass-slow-living-polaroid";

export function GlassSlowLivingPolaroidPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <SlowLivingPolaroidCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassSlowLivingPolaroidPreview;
