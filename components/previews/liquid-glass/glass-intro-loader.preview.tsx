"use client";

import React from "react";
import { GlassIntroLoader } from "../../liquid-glass/glass-intro-loader";

export function GlassIntroLoaderPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassIntroLoader fullScreen={false} />
      </div>
    </div>
  );
}

export default GlassIntroLoaderPreview;
