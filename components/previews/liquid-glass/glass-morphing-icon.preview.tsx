"use client";
import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { GlassMorphingIcon } from "../../liquid-glass/glass-morphing-icon";
export function GlassMorphingIconPreview() {
  const [active,setActive]=useState(false);
  return <div className="relative isolate grid min-h-32 w-full min-w-0 place-items-center bg-slate-100 dark:bg-slate-900">
    <span aria-hidden className="absolute inset-x-0 top-[52%] h-1 bg-emerald-500/60" />
    <button type="button" aria-label="Select item" aria-pressed={active} onClick={()=>setActive(v=>!v)} className="relative grid size-12 place-items-center rounded-full focus-visible:outline-2">
      <GlassMorphingIcon size={32} active={active} from={<Plus size={20} />} to={<Check size={20} />} />
    </button>
  </div>;
}
export default GlassMorphingIconPreview;
