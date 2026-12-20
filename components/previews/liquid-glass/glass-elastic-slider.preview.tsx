"use client";

import React from "react";
import { GlassElasticSlider as ElasticSlider } from "../../liquid-glass/glass-elastic-slider";

export function GlassElasticSliderPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ElasticSlider label="Volume" />
      </div>
    </div>
  );
}
