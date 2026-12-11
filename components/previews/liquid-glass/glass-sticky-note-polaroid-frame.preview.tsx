"use client";

import { GlassStickyNotePolaroidFrame as StickyNotePolaroidFrame } from "@/components/liquid-glass/glass-sticky-note-polaroid-frame";

export function GlassStickyNotePolaroidFramePreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <StickyNotePolaroidFrame />
    </div>
  );
}

export default GlassStickyNotePolaroidFramePreview;
