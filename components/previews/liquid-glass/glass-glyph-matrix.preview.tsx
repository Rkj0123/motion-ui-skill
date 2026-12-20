"use client";

import { useRef } from "react";
import { GlassGlyphMatrix } from "@/components/liquid-glass/glass-glyph-matrix";
import type { GlassGlyphMatrixHandle } from "@/components/liquid-glass/glass-glyph-matrix";

export function GlassGlyphMatrixPreview() {
  const matrix = useRef<GlassGlyphMatrixHandle>(null);
  return <div className="w-full min-w-0 max-w-md space-y-2">
    <GlassGlyphMatrix ref={matrix} className="h-52 rounded-2xl" color="#68e5cf" backgroundColor="#081a22" fontSize={15}/>
    <div className="flex flex-wrap gap-2 text-sm"><button type="button" className="rounded-md border border-border px-3 py-1.5" onClick={() => matrix.current?.togglePause()}>Pause / resume rain</button>
      <button type="button" className="rounded-md border border-border px-3 py-1.5" onClick={() => matrix.current?.reset()}>Reset streams</button></div>
  </div>;
}
