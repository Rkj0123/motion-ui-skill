"use client";

import { GlassSplitText } from "@/components/liquid-glass/glass-split-text";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassSplitTextPreview() {
  const choices = ["Word", "Letter", "Wave"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Entry rhythm" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <GlassSplitText key={mode} text="Ink on glass" by={mode==="Word"?"words":"chars"} mode={mode==="Wave"?"wave":"pop"} className="w-fit max-w-full text-2xl font-semibold"/>
  </TypeSpecimen>;
}
export default GlassSplitTextPreview;
