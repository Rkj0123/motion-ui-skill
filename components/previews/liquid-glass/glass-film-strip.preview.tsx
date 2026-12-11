"use client";

import { GlassFilmStrip as FilmStripCard } from "@/components/liquid-glass/glass-film-strip";

export function GlassFilmStripPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <FilmStripCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassFilmStripPreview;
