"use client";

import { GlassFlipText } from "@/components/liquid-glass/glass-flip-text";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassFlipTextPreview() {
  const choices = ["Flip once", "Loop"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="A hinge on the baseline" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassFlipText key={mode} loop={mode==="Loop"} duration={1.5} className="w-fit max-w-full text-2xl font-semibold">Face to face</GlassFlipText>
  </TypeSpecimen>;
}
export default GlassFlipTextPreview;
