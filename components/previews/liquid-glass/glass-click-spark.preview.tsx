"use client";

import React from "react";
import { GlassClickSpark } from "../../liquid-glass/glass-click-spark";

export function GlassClickSparkPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassClickSpark />
      </div>
    </div>
  );
}

export default GlassClickSparkPreview;
