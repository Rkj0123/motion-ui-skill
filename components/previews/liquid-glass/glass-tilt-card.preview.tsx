"use client";

import { GlassTiltCard } from "../../liquid-glass/glass-tilt-card";

export function GlassTiltCardPreview() {
  return (
    <div className="relative isolate grid min-h-64 w-full min-w-0 max-w-md items-center overflow-clip rounded-[28px] bg-[#132c67] px-[7%] py-9"
      style={{ backgroundImage: "linear-gradient(148deg,#203e8d,#164fbd 45%,#182a5c 85%)" }}>
      <div aria-hidden className="absolute left-[39%] top-1/2 aspect-square w-[66%] -translate-y-1/2 rounded-full bg-[#f77a3b] shadow-[0_14px_18px_#07153770]"
        style={{ backgroundImage: "repeating-radial-gradient(circle,transparent 0 2px,rgba(99,30,15,.50) 2.3px 3px,rgba(255,223,166,.55) 3.3px 4px),linear-gradient(115deg,#a13324,#ff994e 31%,#ffe9b2 45%,#ed6537 62%,#b53c29)" }}>
        <span className="absolute inset-[34%] grid place-items-center rounded-full bg-[#293479]">
          <span className="size-2 rounded-full bg-[#182e67]" />
        </span>
      </div>
      <div className="relative grid w-[78%] max-w-60">
        <GlassTiltCard className="w-full rounded-[20px] px-5 py-4">
          <div className="flex items-center justify-between gap-2 font-mono text-[9px] font-semibold tracking-[.16em]">
            <span>STEREO</span>
            <span aria-hidden className="flex -space-x-1"><i className="size-3 rounded-full border border-current" /><i className="size-3 rounded-full border border-current" /></span>
          </div>
          <h3 className="my-5 font-serif text-[clamp(32px,5vw,49px)] italic leading-[.89] tracking-[-.065em]">After<br />Hours</h3>
          <div className="flex flex-wrap justify-between gap-1 border-t border-white/35 pt-2 font-mono text-[9px] tracking-[.08em]">
            <span>SIDE A</span><span>33⅓ RPM</span>
          </div>
        </GlassTiltCard>
      </div>
    </div>
  );
}
export default GlassTiltCardPreview;
