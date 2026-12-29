"use client";

import { DailyActivityCalendarWidget } from "@/components/liquid-glass/glass-daily-activity-calendar";

export function GlassDailyActivityCalendarWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <DailyActivityCalendarWidget />
    </div>
  );
}