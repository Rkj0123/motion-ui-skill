"use client";

import { RecorderFaceWidget } from "@/components/liquid-glass/glass-recorder-face";

export function GlassRecorderFaceWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <RecorderFaceWidget />
    </div>
  );
}