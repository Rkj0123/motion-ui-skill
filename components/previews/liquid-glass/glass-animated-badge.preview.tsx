"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { SPRING_LAYOUT } from "../../../lib/ease";
import { useMotionPreference } from "../../../lib/hooks/use-motion-preference";
import { GlassLayer } from "../../liquid-glass/glass-layer";
import { GlassAnimatedBadge } from "../../liquid-glass/glass-animated-badge";
import type { AnimatedBadgeStatus } from "../../motion/animated-badge";

const states = [
  ["neutral", "Queued", "#394859"], ["info", "Scheduled", "#154d74"], ["loading", "Exporting", "#4c3982"],
  ["success", "Saved", "#1d5848"], ["warning", "Needs review", "#684921"], ["danger", "Failed", "#732b43"],
] as const satisfies ReadonlyArray<readonly [AnimatedBadgeStatus, string, string]>;

const levels = [12, 22, 34, 20, 43, 65, 38, 25, 46, 74, 52, 80, 61, 38, 55, 84, 67, 40, 70, 95, 77, 52, 63, 44, 58, 86, 97, 73, 51, 60, 41, 35, 48, 30, 18, 28, 12, 20, 32, 15];

export function GlassAnimatedBadgePreview() {
  const [selected, setSelected] = useState(2);
  const [status, label, pigment] = states[selected];
  const reduced = useMotionPreference();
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
      <div role="group" aria-label="Export status"
        className="relative isolate mt-2 grid auto-rows-fr grid-cols-3 rounded-xl bg-[#111620] shadow-[inset_0_1px_3px_#05091166]">
        <motion.span aria-hidden data-status-lens="" className="pointer-events-none absolute left-0 top-0 grid h-1/2 w-1/3 p-0.5"
          initial={false}
          animate={{ x: (selected % 3) * 100 + "%", y: Math.floor(selected / 3) * 100 + "%" }}
          transition={reduced ? { duration: 0 } : SPRING_LAYOUT}>
          <span data-glass-host="" className="relative block rounded-[10px] motion-safe:transition-colors motion-safe:duration-200 border border-white/25 shadow-[inset_0_1px_1px_#ffffff66,0_1px_3px_#0003]"
            style={{ backgroundColor: pigment }}>
            <GlassLayer material="tinted" pull={false} pulse={selected} pulseHold={0.1} />
          </span>
        </motion.span>
        {states.map(([value, name], i) => (
          <button key={value} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}
            className="relative z-10 min-h-9 cursor-pointer rounded-[10px] px-1 text-[10px] font-semibold text-[#b9c3d2] motion-safe:transition-[color,scale] motion-safe:duration-150 hover:text-white focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white motion-safe:active:scale-95 aria-pressed:text-white">
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
export default GlassAnimatedBadgePreview;
