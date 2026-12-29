"use client";

import { IosMapLocationWidget } from "@/components/liquid-glass/glass-ios-map-location";

export function GlassIosMapLocationWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <IosMapLocationWidget />
    </div>
  );
}