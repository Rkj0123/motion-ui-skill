"use client";

import React from "react";
import { GlassScrubInput as ScrubInput } from "../../liquid-glass/glass-scrub-input";

export function GlassScrubInputPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ScrubInput label="Width" defaultValue={240} unit="px" />
      </div>
    </div>
  );
}
