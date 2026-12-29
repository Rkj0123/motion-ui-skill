"use client";

import { GlassFacebookPost as FacebookPostCard } from "@/components/liquid-glass/glass-facebook-post";

export function GlassFacebookPostPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <FacebookPostCard />
    </div>
  );
}

export default GlassFacebookPostPreview;
