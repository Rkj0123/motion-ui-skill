"use client";

import { GlassTextShimmer } from "@/components/liquid-glass/glass-text-shimmer";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassTextShimmerPreview() {
  const choices = ["Slow", "Fast"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Silvered edge · sweep" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassTextShimmer duration={mode==="Slow"?3.4:1.1} className="w-fit max-w-full font-semibold text-2xl">Silver on paper</GlassTextShimmer>
  </TypeSpecimen>;
}
export default GlassTextShimmerPreview;
