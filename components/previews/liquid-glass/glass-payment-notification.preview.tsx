"use client";

import { GlassPaymentNotificationBanner } from "../../liquid-glass/glass-payment-notification";

export function GlassPaymentNotificationBannerPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GlassPaymentNotificationBanner className="min-w-0 max-w-full" />
    </div>
  );
}
export default GlassPaymentNotificationBannerPreview;
