"use client";

import React from "react";
import { GlassHoverImg as HoverImg } from "@/components/liquid-glass/glass-hover-img";

export function GlassHoverImgPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <HoverImg />
      </div>
    </div>
  );
}

export default GlassHoverImgPreview;
