"use client";

import { GlassMusicPlaylist as MusicPlaylistCard } from "@/components/liquid-glass/glass-music-playlist";

export function GlassMusicPlaylistPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <MusicPlaylistCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassMusicPlaylistPreview;
