"use client";

import { useState } from "react";
import { GlassAnimatedBadge } from "../../liquid-glass/glass-animated-badge";
import type { AnimatedBadgeStatus } from "../../motion/animated-badge";

const states = [
  ["neutral", "Queued"], ["info", "Scheduled"], ["loading", "Exporting"],
  ["success", "Saved"], ["warning", "Needs review"], ["danger", "Failed"],
] as const satisfies ReadonlyArray<readonly [AnimatedBadgeStatus, string]>;

const levels = [12, 22, 34, 20, 43, 65, 38, 25, 46, 74, 52, 80, 61, 38, 55, 84, 67, 40, 70, 95, 77, 52, 63, 44, 58, 86, 97, 73, 51, 60, 41, 35, 48, 30, 18, 28, 12, 20, 32, 15];

export function GlassAnimatedBadgePreview() {
  const [selected, setSelected] = useState(2);
  const [status, label] = states[selected];
  return (
    <div className="w-full min-w-0 max-w-[340px] rounded-[22px] bg-[#151923] p-3 text-[#f2f5fb] shadow-[inset_0_1px_#ffffff2e,0_8px_25px_-15px_#000a]">
      <div className="relative isolate overflow-clip rounded-[14px] border border-white/10 bg-[#0c111c] px-4 pb-4 pt-3">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-[13px] font-semibold tracking-tight">Night Drive.wav</span>
          <span className="font-mono text-[8px] tracking-wider text-[#aab7cb]">48 kHz</span>
        </div>
        <div className="relative mt-2 grid h-[86px] place-items-center">
          <div aria-hidden className="absolute inset-x-0 bottom-0 flex h-full items-end justify-between gap-[2px] border-b border-white/20">
            {levels.map((height, i) => (
              <span key={i} className="min-w-0 flex-1 rounded-t-[1px]" style={{
                height: height + "%",
                backgroundColor: i < 17 ? "#27b4af" : i < 29 ? "#e1bb67" : "#ed8475",
                backgroundImage: "repeating-linear-gradient(to top,transparent 0 4px,#122129 4px 6px)",
              }} />
            ))}
          </div>
          <GlassAnimatedBadge status={status} role="status">{label}</GlassAnimatedBadge>
        </div>
      </div>
      <div role="group" aria-label="Export status" className="mt-2 grid grid-cols-3 gap-1">
        {states.map(([value, name], i) => (
          <button key={value} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}
            className="min-h-8 rounded-lg border border-transparent px-1 text-[10px] font-semibold text-[#bdc7d6] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white aria-pressed:border-white/20 aria-pressed:bg-[#343c4c] aria-pressed:text-white">
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
export default GlassAnimatedBadgePreview;
