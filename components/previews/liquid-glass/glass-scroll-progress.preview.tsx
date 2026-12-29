"use client";

import { useId, useMemo, useRef } from "react";
import { GlassScrollProgress } from "@/components/liquid-glass/glass-scroll-progress";
export function GlassScrollProgressPreview() {
  const scroller=useRef<HTMLDivElement>(null), uid=useId().replace(/[^a-zA-Z0-9_-]/g,"");
  const sections=useMemo(()=>["River","Forest","Summit"].map((label,i)=>({label,id:`route-${uid}-${i}`})),[uid]);
  return <div className="relative w-full min-w-0 max-w-sm rounded-2xl border border-border bg-card [transform:translateZ(0)]">
    <div ref={scroller} tabIndex={0} role="region" aria-label="Survey journal" className="h-52 overflow-y-auto rounded-2xl">
      {sections.map((s,i)=><section id={s.id} key={s.id} className="min-h-48 border-b border-border p-4">
        <p className="text-xs text-muted-foreground">Survey 0{i+1}</p><h3 className="font-serif text-3xl">{s.label}</h3>
      </section>)}
    </div>
    <GlassScrollProgress containerRef={scroller} sections={sections}/>
  </div>;
}
export default GlassScrollProgressPreview;
