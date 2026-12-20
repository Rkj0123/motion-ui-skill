"use client";

import React from "react";
import { GlassSplitShowcase as SplitShowcase } from "@/components/liquid-glass/glass-split-showcase";

export function GlassSplitShowcasePreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <SplitShowcase />
      </div>
    </div>
  );
}

export default GlassSplitShowcasePreview;
