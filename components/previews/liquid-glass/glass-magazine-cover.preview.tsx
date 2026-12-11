"use client";

import { coverPlate } from "@/components/liquid-glass/lanes/typography/print-plates";
import { MagazineCoverCard } from "@/components/liquid-glass/glass-magazine-cover";

export function GlassMagazineCoverPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <MagazineCoverCard image={coverPlate} imageAlt="Four overlapping bands on a deep teal cover" className="min-w-0 max-w-full" />
    </div>
  );
}