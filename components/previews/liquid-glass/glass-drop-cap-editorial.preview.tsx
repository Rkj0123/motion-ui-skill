"use client";

import { DropCapEditorialCard } from "@/components/liquid-glass/glass-drop-cap-editorial";

export function GlassDropCapEditorialPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <DropCapEditorialCard className="min-w-0 max-w-full" />
    </div>
  );
}