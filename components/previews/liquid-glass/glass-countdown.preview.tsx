"use client";

import { GlassCountdown } from "@/components/liquid-glass/glass-countdown";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";
import { useState } from "react";
export function GlassCountdownPreview() {
  const [target,setTarget]=useState(()=>Date.now()+60000);
  return <TypeSpecimen title="A one-minute proof" actions={<><TypeKey onClick={()=>setTarget(Date.now()+60000)}>Reset</TypeKey><TypeKey onClick={()=>setTarget(Date.now()-1)}>Finish</TypeKey></>}>
    <GlassCountdown target={target} completeLabel="Proof ready" className="max-w-full" />
  </TypeSpecimen>;
}
export default GlassCountdownPreview;
