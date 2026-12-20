"use client";

import React from "react";
import { GlassStoryCard as StoryCard } from "@/components/liquid-glass/glass-story-card";

export function GlassStoryCardPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <StoryCard />
      </div>
    </div>
  );
}

export default GlassStoryCardPreview;
