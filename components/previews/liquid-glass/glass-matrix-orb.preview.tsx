"use client";

import React from "react";
import MatrixOrb from "@/components/liquid-glass/glass-matrix-orb";

export function GlassMatrixOrbPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <MatrixOrb />
      </div>
    </div>
  );
}
