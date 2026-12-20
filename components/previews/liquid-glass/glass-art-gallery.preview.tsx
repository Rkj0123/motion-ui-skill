"use client";

import React from "react";
import { ArtGallery as ArtGallery } from "@/components/liquid-glass/glass-art-gallery";

export function GlassArtGalleryPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ArtGallery />
      </div>
    </div>
  );
}
