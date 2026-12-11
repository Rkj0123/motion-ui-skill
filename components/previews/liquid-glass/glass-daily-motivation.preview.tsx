"use client";

import { daylightPlate } from "@/components/liquid-glass/lanes/typography/print-plates";
import { DailyMotivationCard } from "@/components/liquid-glass/glass-daily-motivation";

export function GlassDailyMotivationPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <DailyMotivationCard image={daylightPlate} imageAlt="Sun dipping behind a green ridge, a two-color print" className="min-w-0 max-w-full" />
    </div>
  );
}