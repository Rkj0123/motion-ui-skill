"use client";

import { useState } from "react";
import { GlassAnimatedBadge } from "../../liquid-glass/glass-animated-badge";
import type { AnimatedBadgeStatus } from "../../motion/animated-badge";

const states = [
  ["neutral", "Queued"], ["info", "Scheduled"], ["loading", "Exporting"],
  ["success", "Saved"], ["warning", "Needs review"], ["danger", "Failed"],
] as const satisfies ReadonlyArray<readonly [AnimatedBadgeStatus, string]>;

export function GlassAnimatedBadgePreview() {
  const [status, setStatus] = useState<AnimatedBadgeStatus>("loading");
  const label = states.find(([value]) => value === status)![1];
  return (
    <div className="w-full min-w-0 max-w-xs overflow-hidden rounded-3xl border border-border bg-card text-card-foreground">
      <div className="relative grid min-h-36 place-items-center"
        style={{ background: "linear-gradient(125deg,#302e60 0 21%,#a09fe5 21% 37%,#6571b9 37% 61%,#4a4472 61% 77%,#c7c5e9 77%)" }}>
        <GlassAnimatedBadge status={status} role="status">{label}</GlassAnimatedBadge>
      </div>
      <div className="grid min-w-0 gap-3 p-4">
        <div><p className="text-xs text-muted-foreground">Audio export</p>
          <p className="mt-1 text-sm font-semibold">Night Drive.wav</p></div>
        <label className="flex flex-wrap items-center justify-between gap-2 text-xs">
          Export status
          <select value={status}
            onChange={event => setStatus(event.currentTarget.value as AnimatedBadgeStatus)}
            className="min-h-9 rounded-lg border border-border bg-background px-2 text-foreground">
            {states.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
          </select>
        </label>
      </div>
    </div>
  );
}

export default GlassAnimatedBadgePreview;
