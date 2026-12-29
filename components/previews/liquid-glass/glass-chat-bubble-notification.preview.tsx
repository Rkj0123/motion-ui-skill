"use client";

import { GlassChatBubbleNotificationBanner } from "../../liquid-glass/glass-chat-bubble-notification";

export function GlassChatBubbleNotificationBannerPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GlassChatBubbleNotificationBanner className="min-w-0 max-w-full" />
    </div>
  );
}
export default GlassChatBubbleNotificationBannerPreview;
