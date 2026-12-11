"use client";

import { GlassSpinningCounter } from "@/components/liquid-glass/glass-spinning-counter";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassSpinningCounterPreview() {
  const choices = ["1,284", "1,294", "1,184"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Three stops on a register" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassSpinningCounter value={Number(mode.replace(",",""))} className="w-fit max-w-full text-2xl"/>
  </TypeSpecimen>;
}
export default GlassSpinningCounterPreview;
