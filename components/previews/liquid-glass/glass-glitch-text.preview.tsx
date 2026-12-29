"use client";

import { GlassGlitchText } from "@/components/liquid-glass/glass-glitch-text";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassGlitchTextPreview() {
  const choices = ["RGB", "Slice", "Scramble"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="A split signal" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassGlitchText key={mode} trigger="continuous" variant={mode==="RGB"?"rgb-split":mode==="Slice"?"slice":"scramble"} text="Signal found" className="w-fit max-w-full text-2xl"/>
  </TypeSpecimen>;
}
export default GlassGlitchTextPreview;
