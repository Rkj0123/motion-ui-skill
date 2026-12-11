"use client";

import { GlassTransformBoxFrame as TransformBoxFrame } from "@/components/liquid-glass/glass-transform-box-frame";

export function GlassTransformBoxFramePreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <TransformBoxFrame />
    </div>
  );
}

export default GlassTransformBoxFramePreview;
