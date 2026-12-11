"use client";

import { GlassLinkedInPost as LinkedInPostCard } from "@/components/liquid-glass/glass-linked-in-post";

export function GlassLinkedInPostPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <LinkedInPostCard />
    </div>
  );
}

export default GlassLinkedInPostPreview;
