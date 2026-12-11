"use client";

import { useState } from "react";
import { GlassShaderBackground } from "@/components/liquid-glass/glass-shader-background";

export function GlassShaderBackgroundPreview() {
  const [field, setField] = useState("waves");
  return <div className="w-full min-w-0 max-w-md space-y-3">
    <div className="relative h-48 overflow-hidden rounded-2xl">
      {field === "waves" ? <GlassShaderBackground variant="waves" colorFront="#93e0d7" colorBack="#163b59" /> :
        <GlassShaderBackground variant="voronoi" colors={["#ef917a", "#72428f", "#f4c29b"]} speed={.35} />}
    </div>
    <label className="flex items-center gap-2 text-sm">Field <select className="rounded-md border border-border bg-background px-2 py-1 text-foreground" value={field} onChange={e => setField(e.target.value)}><option value="waves">Waves</option><option value="voronoi">Voronoi cells</option></select></label>
  </div>;
}
