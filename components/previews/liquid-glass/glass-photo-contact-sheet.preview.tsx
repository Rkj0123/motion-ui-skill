"use client";

import { GlassPhotoContactSheet as PhotoContactSheetCard } from "@/components/liquid-glass/glass-photo-contact-sheet";

export function GlassPhotoContactSheetPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <PhotoContactSheetCard />
    </div>
  );
}

export default GlassPhotoContactSheetPreview;
