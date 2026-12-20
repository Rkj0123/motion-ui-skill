"use client";

import { GlassThreadsPost as ThreadsPostCard } from "@/components/liquid-glass/glass-threads-post";

export function GlassThreadsPostPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <ThreadsPostCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassThreadsPostPreview;
