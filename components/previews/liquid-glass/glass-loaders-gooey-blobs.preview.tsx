"use client";

import React from "react";
import LoadersGooeyBlobs from "../../liquid-glass/glass-loaders-gooey-blobs";

export function GlassLoaderGooeyBlobsPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <LoadersGooeyBlobs />
      </div>
    </div>
  );
}

export default GlassLoaderGooeyBlobsPreview;
