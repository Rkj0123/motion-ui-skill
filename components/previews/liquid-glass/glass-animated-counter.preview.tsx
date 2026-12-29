"use client";

import { GlassAnimatedCounter } from "@/components/liquid-glass/glass-animated-counter";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassAnimatedCounterPreview() {
  const choices = ["12,345", "9,806", "10,000"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Digital typesetting" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassAnimatedCounter value={Number(mode.replace(",",""))} className="w-fit max-w-full text-2xl font-semibold"/>
  </TypeSpecimen>;
}
export default GlassAnimatedCounterPreview;
