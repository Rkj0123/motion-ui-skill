"use client";

import { useState } from "react";
import { GlassSpeedWarp } from "@/components/liquid-glass/glass-speed-warp";

export function GlassSpeedWarpPreview() {
  const [speed, setSpeed] = useState(9);
  const [paused, setPaused] = useState(false);
  return <div className="w-full min-w-0 max-w-md space-y-2">
    <div className="h-52 overflow-hidden rounded-2xl" style={{ background: "radial-gradient(ellipse,#1b344d,#080e1b 80%)" }}>
      <GlassSpeedWarp starCount={480} speed={speed} paused={paused} />
    </div>
    <div className="flex flex-wrap items-center gap-3 text-sm"><label className="flex items-center gap-2">Velocity <input aria-label="Warp velocity" className="w-20 max-w-full" type="range" min={1} max={32} value={speed} onChange={e => setSpeed(Number(e.target.value))}/></label>
      <button type="button" aria-pressed={paused} className="rounded border border-border px-2 py-1" onClick={() => setPaused(p => !p)}>{paused ? "Resume" : "Pause"}</button></div>
  </div>;
}
