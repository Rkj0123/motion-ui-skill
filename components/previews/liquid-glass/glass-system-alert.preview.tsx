"use client";

import { GlassSystemAlertBanner } from "../../liquid-glass/glass-system-alert";

export function GlassSystemAlertBannerPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GlassSystemAlertBanner className="min-w-0 max-w-full" />
    </div>
  );
}
export default GlassSystemAlertBannerPreview;
