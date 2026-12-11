"use client";

import { GlassTransformPlusFrame as TransformPlusFrame } from "@/components/liquid-glass/glass-transform-plus-frame";

export function GlassTransformPlusFramePreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <TransformPlusFrame />
    </div>
  );
}

export default GlassTransformPlusFramePreview;
