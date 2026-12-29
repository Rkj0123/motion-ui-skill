"use client";

import { GlassCircleCutFrame as CircleCutFrame } from "@/components/liquid-glass/glass-circle-cut-frame";

export function GlassCircleCutFramePreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <CircleCutFrame className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassCircleCutFramePreview;
