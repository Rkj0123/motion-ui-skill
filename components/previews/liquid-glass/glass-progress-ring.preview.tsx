"use client";

import { GlassProgressRing } from "../../liquid-glass/glass-progress-ring";
import { useState } from "react";

export function GlassProgressRingPreview() {
  const [progress, setProgress] = useState(68);

  return (
    <div className="flex flex-col items-center gap-4 p-8 bg-card rounded-2xl border border-border">
      <GlassProgressRing value={progress} size="lg" status="default" />
      <div className="flex gap-2">
        <button
          onClick={() => setProgress(Math.max(0, progress - 15))}
          className="px-3 py-1 text-xs rounded-lg border border-border"
        >
          -15%
        </button>
        <button
          onClick={() => setProgress(Math.min(100, progress + 15))}
          className="px-3 py-1 text-xs rounded-lg bg-primary text-primary-foreground font-semibold"
        >
          +15%
        </button>
      </div>
    </div>
  );
}
export default GlassProgressRingPreview;
