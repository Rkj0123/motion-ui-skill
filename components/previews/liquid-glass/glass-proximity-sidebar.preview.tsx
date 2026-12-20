"use client";

import { useId, useMemo } from "react";
import { GlassProximitySidebar } from "@/components/liquid-glass/glass-proximity-sidebar";

export function GlassProximitySidebarPreview() {
  const id = useId();
  const sections = useMemo(() => ["Overview","Details","Return route"].map((label,index)=>({id:`${id}-s${index}`, label})), [id]);
  return <div className="relative isolate mx-auto flex w-full min-w-0 max-w-lg items-stretch rounded-2xl border border-border bg-card text-card-foreground">
    <div className="flex w-20 shrink-0 items-center overflow-hidden"><GlassProximitySidebar sections={sections} side="left" /></div>
    <div role="region" aria-label="Field notes" tabIndex={0} className="h-52 min-w-0 flex-1 overflow-y-auto overscroll-contain rounded-r-2xl p-3">
      {sections.map(({id,label},i)=><section key={id} id={id} className="min-h-48 border-b border-border py-3"><span className="font-mono text-xs text-muted-foreground">LOG / 0{i+1}</span><h3 className="mt-2 font-serif text-xl">{label}</h3><p className="mt-3 text-sm">{["Read the ridge before setting out.","Blue markers identify each crossing.","Follow the low bank to the old mill."][i]}</p></section>)}
    </div>
  </div>;
}
export default GlassProximitySidebarPreview;
