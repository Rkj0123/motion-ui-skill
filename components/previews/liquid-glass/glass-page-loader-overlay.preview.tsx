"use client";

import { GlassPageLoaderOverlay } from "../../liquid-glass/glass-page-loader-overlay";

export function GlassPageLoaderOverlayPreview() {
  return (
    <div className="relative isolate h-64 w-full overflow-hidden rounded-xl [transform:translateZ(0)]">
      <GlassPageLoaderOverlay />
    </div>
  );
}
export default GlassPageLoaderOverlayPreview;
