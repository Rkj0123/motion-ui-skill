"use client";

import React from "react";
import { SplitButton as SplitButton } from "../../liquid-glass/glass-split-button";

export function GlassSplitButtonPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <SplitButton label="Publish" actions={[{ label: "Save draft" }, { label: "Schedule" }]} />
      </div>
    </div>
  );
}

export default GlassSplitButtonPreview;
