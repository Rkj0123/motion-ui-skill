"use client";

import { GlassMorphingBlob } from "@/components/liquid-glass/glass-morphing-blob";

export function GlassMorphingBlobPreview() {
  return <div className="grid h-56 w-full min-w-0 max-w-md place-items-center overflow-hidden rounded-2xl" style={{ background: "repeating-linear-gradient(110deg,#14283f 0 16px,#19344a 16px 19px)" }}>
    <GlassMorphingBlob width={300} height={220} className="h-full max-w-full" baseRadius={72} variance={13} colors={["#cbaaff", "#72eee0"]}/>
  </div>;
}
