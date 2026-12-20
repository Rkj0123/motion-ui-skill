"use client";

import { useState } from "react";
import { GlassOriginDropdown } from "@/components/liquid-glass/glass-origin-dropdown";

export function GlassOriginDropdownPreview() {
  const [view, setView] = useState("Contours");
  return <div className="w-full min-w-0 max-w-sm space-y-3">
    <GlassOriginDropdown placeholder="Map layer" items={["Contours","Trails","Terrain"].map(label => ({id:label,label,onSelect:() => setView(label)}))}/>
    <p role="status" className="text-sm text-muted-foreground">Showing: {view}</p>
  </div>;
}
export default GlassOriginDropdownPreview;
