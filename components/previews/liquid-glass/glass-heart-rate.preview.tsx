"use client";

import { HeartRateWidget } from "@/components/liquid-glass/glass-heart-rate";

export function GlassHeartRateWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <HeartRateWidget />
    </div>
  );
}