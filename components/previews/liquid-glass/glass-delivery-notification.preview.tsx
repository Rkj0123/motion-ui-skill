"use client";

import { GlassDeliveryNotificationBanner } from "../../liquid-glass/glass-delivery-notification";

export function GlassDeliveryNotificationBannerPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GlassDeliveryNotificationBanner className="min-w-0 max-w-full" />
    </div>
  );
}
export default GlassDeliveryNotificationBannerPreview;
