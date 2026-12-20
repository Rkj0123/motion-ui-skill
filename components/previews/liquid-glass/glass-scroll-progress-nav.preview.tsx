"use client";

import { useId, useMemo, useRef } from "react";
import { GlassScrollProgressNav } from "@/components/liquid-glass/glass-scroll-progress-nav";
export function GlassScrollProgressNavPreview() {
  const scroller=useRef<HTMLDivElement>(null), id=useId().replace(/[^a-zA-Z0-9_-]/g,"");
  const items=useMemo(()=>["Plateau","Forest","Marsh"].map((label,i)=>({id:`trail-${id}-${i}`,label,index:'0'+(i+1)})),[id]);
  return <div className="w-full min-w-0 max-w-md space-y-2">
    <GlassScrollProgressNav mode="inline" containerRef={scroller} sections={items}/>
    <div ref={scroller} tabIndex={0} role="region" aria-label="Trail descriptions" className="h-44 overflow-y-auto rounded-xl border border-border">
      {items.map(s=><section id={s.id} key={s.id} className="min-h-44 border-b border-border bg-card p-4"><span className="font-mono text-xs text-muted-foreground">{s.index}</span><h3 className="font-serif text-2xl">{s.label}</h3></section>)}
    </div>
  </div>;
}
export default GlassScrollProgressNavPreview;
