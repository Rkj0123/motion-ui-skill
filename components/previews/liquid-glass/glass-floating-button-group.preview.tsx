"use client";

import React from "react";
import { FloatingButtonGroup as FloatingButtonGroup } from "../../liquid-glass/glass-floating-button-group";

export function GlassFloatingButtonGroupPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <FloatingButtonGroup label="Board actions" items={[{ id: "add", label: "Add" }, { id: "share", label: "Share" }]} />
      </div>
    </div>
  );
}

export default GlassFloatingButtonGroupPreview;
