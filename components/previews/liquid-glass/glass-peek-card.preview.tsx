"use client";

import React from "react";
import { PeekCard as PeekCard } from "@/components/liquid-glass/glass-peek-card";

export function PeekCardPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <PeekCard children={<div className="rounded border bg-background p-6">Peek at the project details</div>} />
      </div>
    </div>
  );
}

export { PeekCardPreview as GlassPeekCardPreview };
export default PeekCardPreview;
