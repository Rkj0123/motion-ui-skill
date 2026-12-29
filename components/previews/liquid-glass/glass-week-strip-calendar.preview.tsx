"use client";

import { WeekStripCalendar } from "@/components/liquid-glass/glass-week-strip-calendar";

export function GlassWeekStripCalendarPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <WeekStripCalendar className="min-w-0 max-w-full" />
    </div>
  );
}