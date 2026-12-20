"use client";

import { TorchFaceWidget } from "@/components/liquid-glass/glass-torch-face";

export function GlassTorchFaceWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <TorchFaceWidget />
    </div>
  );
}