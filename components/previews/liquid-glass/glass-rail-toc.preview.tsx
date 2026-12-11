"use client";

import { useId, useMemo, useRef } from "react";
import { GlassRailToc } from "@/components/liquid-glass/glass-rail-toc";

export function GlassRailTocPreview() {
  const id = useId(), viewport = useRef<HTMLDivElement>(null);
  const items = useMemo(() => ["Overview","Details","Waypoints"].map((label,index)=>({id:`${id}-p${index}`,label,depth:index===1?1:0})), [id]);
  return <div className="mx-auto grid w-full min-w-0 max-w-lg gap-3 rounded-2xl border border-border bg-card p-3 text-card-foreground">
    <GlassRailToc title="Expedition guide" items={items} offset={6} containerRef={viewport} />
    <div ref={viewport} role="region" aria-label="Expedition guide reading pane" tabIndex={0} className="h-28 min-w-0 overflow-y-auto overscroll-contain border-t border-border">
      {items.map(({id,label},i)=><section id={id} key={id} className="min-h-32 py-2"><h3 className="font-serif text-lg">{label}</h3><p className="text-sm text-muted-foreground">{["Cross the meadow before the ridge.","Check the markers on the creek bank.","Find the cairn above the pass."][i]}</p></section>)}
    </div>
  </div>;
}
export default GlassRailTocPreview;
