"use client";

import { GlassProGradientText } from "@/components/liquid-glass/glass-pro-gradient-text";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassProGradientTextPreview() {
  const choices = ["Copper", "Jade"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Pigment under glass" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassProGradientText colors={mode==="Copper"?["#ba593a","#a73356","#cc7748","#ba593a"]:["#257a68","#318899","#4c72a8","#257a68"]} className="w-fit max-w-full text-2xl sm:text-3xl">A moving hue</GlassProGradientText>
  </TypeSpecimen>;
}
export default GlassProGradientTextPreview;
