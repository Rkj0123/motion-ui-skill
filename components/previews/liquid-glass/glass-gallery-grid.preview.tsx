"use client";

import { GlassGalleryGrid as GalleryGridCard } from "@/components/liquid-glass/glass-gallery-grid";

export function GlassGalleryGridPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GalleryGridCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassGalleryGridPreview;
