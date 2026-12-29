"use client";

import { GlassNumberField } from "../../liquid-glass/glass-number-field";

export function GlassNumberFieldPreview() {
  return (
    <div className="mx-auto grid w-full min-w-0 max-w-xs justify-items-start gap-3 rounded-3xl bg-background p-4 text-foreground">
      <span className="text-sm font-medium">Exposure compensation</span>
      <GlassNumberField aria-label="Exposure compensation" min={-3} max={3} step={0.5} defaultValue={0.5} suffix="EV" />
    </div>
  );
}
