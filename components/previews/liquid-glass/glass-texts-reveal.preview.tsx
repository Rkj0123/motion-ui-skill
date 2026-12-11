"use client";

import { GlassTextsReveal } from "@/components/liquid-glass/glass-texts-reveal";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassTextsRevealPreview() {
  const choices = ["Slow", "Fast"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="First word marks the entry" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassTextsReveal key={mode} text="Each word finds its place." stagger={mode==="Slow"?.12:.035} className="text-xl md:text-2xl"/>
  </TypeSpecimen>;
}
export default GlassTextsRevealPreview;
