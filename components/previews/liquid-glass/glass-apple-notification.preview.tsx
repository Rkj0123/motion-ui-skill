"use client";

import { GlassAppleNotificationBanner } from "../../liquid-glass/glass-apple-notification";

export function GlassAppleNotificationBannerPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GlassAppleNotificationBanner className="min-w-0 max-w-full" />
    </div>
  );
}
export default GlassAppleNotificationBannerPreview;
