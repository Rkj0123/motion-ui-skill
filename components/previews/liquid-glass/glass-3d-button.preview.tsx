"use client";

import { GlassThreeDButton } from "../../liquid-glass/glass-3d-button";

export function GlassThreeDButtonPreview() {
  return (
    <div className="relative isolate flex min-h-40 w-full min-w-0 flex-wrap items-center justify-center gap-3 rounded-xl bg-slate-100 p-3 dark:bg-slate-900">
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[48%] -z-10 h-1 bg-sky-600/55" />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[56%] -z-10 h-px bg-amber-600/65" />
      <GlassThreeDButton variant="solid">Run build</GlassThreeDButton>
    </div>
  );
}
export default GlassThreeDButtonPreview;
