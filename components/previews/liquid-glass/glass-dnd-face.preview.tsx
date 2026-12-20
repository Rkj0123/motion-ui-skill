"use client";

import { DndFaceWidget } from "@/components/liquid-glass/glass-dnd-face";

export function GlassDndFaceWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <DndFaceWidget />
    </div>
  );
}