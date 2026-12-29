"use client";

import { useState } from "react";
import { GlassLiquidMetal } from "@/components/liquid-glass/glass-liquid-metal";

export function GlassLiquidMetalPreview() {
  const [copper, setCopper] = useState(false);
  return <div className="w-full min-w-0 max-w-md space-y-2">
    <div className="relative h-48 overflow-hidden rounded-2xl"><GlassLiquidMetal colorBack={copper ? "#784b40" : "#687989"} colorTint={copper ? "#f4c9a8" : "#effcff"} repetition={4} /></div>
    <button type="button" aria-pressed={copper} className="rounded-md border border-border px-3 py-1.5 text-sm" onClick={() => setCopper(v => !v)}>Copper tint</button>
  </div>;
}
