"use client";

import React from "react";
import { GlassSlider as Slider } from "../../liquid-glass/glass-slider";

export function GlassSliderPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <Slider label="Volume" defaultValue={40} />
      </div>
    </div>
  );
}
