"use client";

import React from "react";
import { GlassCircularOrbit as CircularOrbit } from "@/components/liquid-glass/glass-circular-orbit";

export function GlassCircularOrbitPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <CircularOrbit />
      </div>
    </div>
  );
}

export default GlassCircularOrbitPreview;
