"use client";

import { GlassScrollArea } from "@/components/liquid-glass/glass-scroll-area";
export function GlassScrollAreaPreview() {
  return <GlassScrollArea label="Expedition log" maxHeight={180} scrollbars="always" className="w-full min-w-0 max-w-sm rounded-xl border border-border bg-card p-3">
    <ol className="space-y-3">
      {["River crossing","Old mill","Juniper ridge","Survey marker","East cairn","Blue pool","Lookout","Return trail"].map((name,i)=>
        <li key={name} className="flex items-baseline gap-4 border-b border-border py-2 text-sm"><span className="font-mono text-xs text-muted-foreground">{String(i+1).padStart(2,"0")}</span>{name}</li>)}
    </ol>
  </GlassScrollArea>;
}
export default GlassScrollAreaPreview;
