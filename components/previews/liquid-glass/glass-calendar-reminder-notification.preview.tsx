"use client";

import { GlassCalendarReminderNotificationBanner } from "../../liquid-glass/glass-calendar-reminder-notification";

export function GlassCalendarReminderNotificationBannerPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GlassCalendarReminderNotificationBanner className="min-w-0 max-w-full" />
    </div>
  );
}
export default GlassCalendarReminderNotificationBannerPreview;
