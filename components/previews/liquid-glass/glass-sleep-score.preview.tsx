"use client";

import { SleepScoreWidget } from "@/components/liquid-glass/glass-sleep-score";

export function GlassSleepScoreWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <SleepScoreWidget />
    </div>
  );
}