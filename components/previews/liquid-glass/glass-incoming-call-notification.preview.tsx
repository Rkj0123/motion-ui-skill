"use client";

import { GlassIncomingCallNotificationBanner } from "../../liquid-glass/glass-incoming-call-notification";

export function GlassIncomingCallNotificationBannerPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GlassIncomingCallNotificationBanner className="min-w-0 max-w-full" />
    </div>
  );
}
export default GlassIncomingCallNotificationBannerPreview;
