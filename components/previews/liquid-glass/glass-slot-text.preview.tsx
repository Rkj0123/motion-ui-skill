"use client";

import { GlassSlotText } from "@/components/liquid-glass/glass-slot-text";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassSlotTextPreview() {
  const choices = ["At gate", "Boarding", "Departed"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Split-flap dispatch" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassSlotText value={mode} announce className="w-fit max-w-full text-2xl font-semibold"/>
  </TypeSpecimen>;
}
export default GlassSlotTextPreview;
