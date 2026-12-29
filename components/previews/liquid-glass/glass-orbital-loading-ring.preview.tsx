"use client";

import React from "react";
import { GlassOrbitalLoadingRing } from "../../liquid-glass/glass-orbital-loading-ring";

export function GlassOrbitalLoadingRingPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassOrbitalLoadingRing />
      </div>
    </div>
  );
}

export default GlassOrbitalLoadingRingPreview;
