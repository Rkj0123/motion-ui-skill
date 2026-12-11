"use client";

import React from "react";
import { GlassGridReveal } from "../../liquid-glass/glass-grid-reveal";

export function GlassGridRevealPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassGridReveal />
      </div>
    </div>
  );
}

export default GlassGridRevealPreview;
