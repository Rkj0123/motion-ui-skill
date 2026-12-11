"use client";

import { GlassInViewTitle } from "@/components/liquid-glass/glass-in-view-title";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassInViewTitlePreview() {
  const choices = ["Word", "Line", "Blur", "Tracking", "Wipe"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Five ways into a headline" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassInViewTitle key={mode} text="In plain sight" variant={mode.toLowerCase() as "word"|"line"|"blur"|"tracking"|"wipe"} className="w-fit max-w-full text-2xl font-semibold"/>
  </TypeSpecimen>;
}
export default GlassInViewTitlePreview;
