"use client";
import { useState } from "react";
import { GlassIconMorph } from "../../liquid-glass/glass-icon-morph";
export function GlassIconMorphPreview() {
  const [active,setActive]=useState(false);
  return <div className="relative isolate grid min-h-32 w-full min-w-0 place-items-center rounded-xl bg-slate-100 dark:bg-slate-900">
    <span aria-hidden className="absolute inset-x-0 top-[53%] h-1 bg-teal-500/65" />
    <button type="button" aria-label={active?"Pause":"Play"} aria-pressed={active} onClick={()=>setActive(v=>!v)} className="relative grid size-12 place-items-center rounded-full focus-visible:outline-2">
      <GlassIconMorph name="play" state={active} size={36} />
    </button>
  </div>;
}
export default GlassIconMorphPreview;
