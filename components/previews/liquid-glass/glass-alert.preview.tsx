"use client";

import React from "react";
import { GlassAlert } from "../../liquid-glass/glass-alert";

export function GlassAlertPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassAlert title="Changes saved" children="Your component settings are up to date." />
      </div>
    </div>
  );
}

export default GlassAlertPreview;
