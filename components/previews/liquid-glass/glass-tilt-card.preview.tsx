"use client";

import { GlassTiltCard } from "../../liquid-glass/glass-tilt-card";

export function GlassTiltCardPreview() {
  return (
    <div className="relative grid w-full min-w-0 max-w-md place-items-center overflow-clip rounded-3xl px-5 py-10"
      style={{ background: "linear-gradient(156deg,#c1d8d9 0 30%,#668b87 30% 46%,#28534e 46% 66%,#113630 66%)" }}>
      <GlassTiltCard className="w-64 max-w-full rounded-3xl p-5">
        <div className="flex items-center justify-between text-xs font-medium">
          <span>Summit pass</span>
          <svg aria-hidden width="32" height="21" viewBox="0 0 32 21" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m1 19 8-12 5 7 7-12 10 17H1Z M17 9l4 2 3-4" />
          </svg>
        </div>
        <h3 className="mt-8 text-3xl leading-none font-semibold tracking-tight">Mont Blanc</h3>
        <p className="mt-2 text-sm tabular-nums">4,806 m · Western Alps</p>
      </GlassTiltCard>
    </div>
  );
}

export default GlassTiltCardPreview;
