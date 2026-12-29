"use client";

import React from "react";
import { GlassLiquidToggle as LiquidToggle } from "../../liquid-glass/glass-liquid-toggle";

export function GlassLiquidTogglePreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <LiquidToggle />
      </div>
    </div>
  );
}
