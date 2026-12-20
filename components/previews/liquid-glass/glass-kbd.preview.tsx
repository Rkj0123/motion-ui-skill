"use client";

import { GlassKbd } from "@/components/liquid-glass/glass-kbd";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassKbdPreview() {
  const choices = ["Search", "Escape", "Find"] as const;
  const [mode,setMode]=useState<(typeof choices)[number]>(choices[0]);

  return <TypeSpecimen title="Key press depth" actions={choices.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}>
    <div className="flex items-center gap-3"><GlassKbd keys={mode==="Search"?["cmd","k"]:mode==="Escape"?["esc"]:["ctrl","f"]} size="md" /><span className="text-sm">{mode==="Search"?"Command menu":mode==="Escape"?"Dismiss a panel":"Find on page"}</span></div>
  </TypeSpecimen>;
}
export default GlassKbdPreview;
