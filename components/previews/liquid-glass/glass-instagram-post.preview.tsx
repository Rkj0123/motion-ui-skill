"use client";

import { GlassInstagramPost as InstagramPostCard } from "@/components/liquid-glass/glass-instagram-post";

export function GlassInstagramPostPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <InstagramPostCard />
    </div>
  );
}

export default GlassInstagramPostPreview;
