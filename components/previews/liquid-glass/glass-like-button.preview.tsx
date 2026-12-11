"use client";
import { GlassLikeButton } from "../../liquid-glass/glass-like-button";

export function GlassLikeButtonPreview() {
  return <div className="relative isolate grid min-h-32 w-full min-w-0 place-items-center rounded-2xl bg-rose-50 p-3 dark:bg-[#29212a]">
    <div aria-hidden className="pointer-events-none absolute inset-x-0 flex items-center justify-center gap-1">
      {[8,12,17,9,16,22,12,18,27,32,20,13,24,16,10,19,14,9,13,7].map((height,i) =>
        <span key={i} className="w-1 rounded-full bg-rose-500/80" style={{height}} />)}
    </div>
    <GlassLikeButton count={128} />
  </div>;
}
export default GlassLikeButtonPreview;
