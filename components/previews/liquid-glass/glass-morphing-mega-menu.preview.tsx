"use client";

import React from "react";
import { MorphingMegaMenu as MorphingMegaMenu } from "@/components/liquid-glass/glass-morphing-mega-menu";

export function MorphingMegaMenuPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <MorphingMegaMenu />
      </div>
    </div>
  );
}

export { MorphingMegaMenuPreview as GlassMorphingMegaMenuPreview };
export default MorphingMegaMenuPreview;
