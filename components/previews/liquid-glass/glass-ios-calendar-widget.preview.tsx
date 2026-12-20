"use client";

import { IosCalendarWidget } from "@/components/liquid-glass/glass-ios-calendar-widget";

export function GlassIosCalendarWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <IosCalendarWidget />
    </div>
  );
}