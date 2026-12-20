"use client";

import React from "react";
import GlassSpinner from "../../liquid-glass/glass-spinner";

export function GlassSpinnerPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassSpinner />
      </div>
    </div>
  );
}

export default GlassSpinnerPreview;
