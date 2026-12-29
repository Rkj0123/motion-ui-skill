"use client";

import { GlassGalleryWall as GalleryWallCard } from "@/components/liquid-glass/glass-gallery-wall";

export function GlassGalleryWallPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GalleryWallCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassGalleryWallPreview;
