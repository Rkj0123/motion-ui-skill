"use client";

import { GlassTextReveal } from "@/components/liquid-glass/glass-text-reveal";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassTextRevealPreview() {
  const choices = ["Words", "Letters"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Typesetter · arrival" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassTextReveal key={mode} text={["Make room","for light."]} split={mode==="Words"?"word":"char"} className="w-fit max-w-full font-semibold text-2xl"/>
  </TypeSpecimen>;
}
export default GlassTextRevealPreview;
