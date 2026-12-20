"use client";

import React from "react";
import GlassDismissableToast from "../../liquid-glass/glass-dismissable-toast";

export function GlassDismissableToastPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassDismissableToast title="Changes saved" description="Your project is up to date." />
      </div>
    </div>
  );
}

export default GlassDismissableToastPreview;
