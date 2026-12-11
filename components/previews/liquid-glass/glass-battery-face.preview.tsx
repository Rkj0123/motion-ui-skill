"use client";

import { BatteryFaceWidget } from "@/components/liquid-glass/glass-battery-face";

export function GlassBatteryFaceWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <BatteryFaceWidget />
    </div>
  );
}