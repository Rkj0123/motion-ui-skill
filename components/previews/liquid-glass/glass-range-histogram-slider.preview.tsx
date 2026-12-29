"use client";

import React from "react";
import { GlassRangeHistogramSlider as RangeHistogramSlider } from "../../liquid-glass/glass-range-histogram-slider";

export function GlassRangeHistogramSliderPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <RangeHistogramSlider label="Price range" data={[2, 5, 9, 14, 18, 12, 8, 4]} />
      </div>
    </div>
  );
}
