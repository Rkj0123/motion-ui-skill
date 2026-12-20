"use client";

import { GlassTextMorph } from "@/components/liquid-glass/glass-text-morph";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassTextMorphPreview() {
  const choices = ["Mark", "Marker", "Marked"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Only the new syllable moves" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassTextMorph text={mode} className="w-fit max-w-full text-3xl font-semibold"/>
  </TypeSpecimen>;
}
export default GlassTextMorphPreview;
