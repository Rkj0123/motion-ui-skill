"use client";

import { GlassDepthCorridor } from "@/components/liquid-glass/glass-depth-corridor";

export function GlassDepthCorridorPreview() {
  return <div className="w-full min-w-0 max-w-md"><GlassDepthCorridor layers={[
    { id: "coast", title: "Coast", subtitle: "Plate 01", content: "Juniper trees along the shore." },
    { id: "ridge", title: "Ridge", subtitle: "Plate 02", content: "The path above the tree line." },
    { id: "basin", title: "Basin", subtitle: "Plate 03", content: "A still lake below the pass." },
  ]}/></div>;
}
