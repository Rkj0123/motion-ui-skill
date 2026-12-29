"use client";

import { useState } from "react";
import { GlassFileMenu } from "@/components/liquid-glass/glass-file-menu";

export function GlassFileMenuPreview() {
  const [action, setAction] = useState("");
  return <div className="relative isolate mx-auto grid min-h-64 w-full min-w-0 max-w-md place-items-center rounded-2xl border border-border bg-card p-6 text-foreground">
    <svg aria-hidden="true" viewBox="0 0 420 245" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 -z-10 size-full rounded-2xl text-cyan-500/25">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">{[0,1,2,3,4,5,6,7].map(i=><path key={i} transform={`translate(${i*7} ${i*5})`} d="M-44 64C30 127 41 29 116 64S192 181 258 122 330 26 430 83"/>)}</g>
    </svg>
    <span className="absolute left-4 top-3 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">Field archive / 08</span>
    <GlassFileMenu cardTitle="Survey sketches" cardHint="Click or right-click" onItemClick={item=>setAction(item.label || "")} />
    <span role="status" className="absolute bottom-3 left-4 right-4 text-center text-xs text-muted-foreground">{action ? `${action} selected` : ""}</span>
  </div>;
}
export default GlassFileMenuPreview;
