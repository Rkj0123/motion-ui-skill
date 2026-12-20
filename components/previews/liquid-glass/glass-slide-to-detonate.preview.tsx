"use client";
import { GlassSlideToDetonate } from "../../liquid-glass/glass-slide-to-detonate";
export function GlassSlideToDetonatePreview() {
  return <div className="relative isolate grid min-h-36 w-full min-w-0 place-items-center rounded-xl bg-slate-100 p-2 dark:bg-slate-900">
    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[53%] h-1 bg-amber-500/65" />
    <GlassSlideToDetonate>Slide to launch</GlassSlideToDetonate>
  </div>;
}
export default GlassSlideToDetonatePreview;
