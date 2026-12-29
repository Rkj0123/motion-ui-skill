"use client";

import { GlassTextSwap } from "@/components/liquid-glass/glass-text-swap";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassTextSwapPreview() {
  const choices = ["North", "South", "East"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Typecase · vertical travel" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassTextSwap text={mode} direction={mode==="South"?"down":"up"} className="w-fit max-w-full rounded-md px-3 py-1 font-semibold text-3xl"/>
  </TypeSpecimen>;
}
export default GlassTextSwapPreview;
