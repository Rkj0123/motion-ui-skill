"use client";

import React from "react";
import { GlassMorphingShapeLoader } from "../../liquid-glass/glass-morphing-shape-loader";

export function GlassMorphingShapeLoaderPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassMorphingShapeLoader />
      </div>
    </div>
  );
}

export default GlassMorphingShapeLoaderPreview;
