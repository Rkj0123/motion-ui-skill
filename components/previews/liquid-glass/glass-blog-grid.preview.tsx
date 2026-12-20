"use client";

import React from "react";
import { BlogGrid as BlogGrid } from "@/components/liquid-glass/glass-blog-grid";

export function GlassBlogGridPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <BlogGrid />
      </div>
    </div>
  );
}
