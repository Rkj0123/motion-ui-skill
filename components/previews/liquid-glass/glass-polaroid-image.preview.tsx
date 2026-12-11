"use client";

import { GlassPolaroidImage as PolaroidImageCard } from "@/components/liquid-glass/glass-polaroid-image";

export function GlassPolaroidImagePreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <PolaroidImageCard />
    </div>
  );
}

export default GlassPolaroidImagePreview;
