"use client";

import { GlassMusicPlayer as MusicPlayerCard } from "@/components/liquid-glass/glass-music-player";

export function GlassMusicPlayerPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <MusicPlayerCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassMusicPlayerPreview;
