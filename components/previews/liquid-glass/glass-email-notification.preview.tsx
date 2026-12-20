"use client";

import { GlassEmailNotificationBanner } from "../../liquid-glass/glass-email-notification";

export function GlassEmailNotificationBannerPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GlassEmailNotificationBanner className="min-w-0 max-w-full" />
    </div>
  );
}
export default GlassEmailNotificationBannerPreview;
