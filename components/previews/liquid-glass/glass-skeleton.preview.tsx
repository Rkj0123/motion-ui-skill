"use client";

import React from "react";
import { GlassSkeleton } from "../../liquid-glass/glass-skeleton";

export function GlassSkeletonPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassSkeleton />
      </div>
    </div>
  );
}

export default GlassSkeletonPreview;
