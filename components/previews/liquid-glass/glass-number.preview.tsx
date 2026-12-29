"use client";
import {useState} from "react";
import {GlassNumber,GlassNumberTicker,GlassDigitSwap} from "@/components/liquid-glass/glass-number";
import {TypeSpecimen,TypeKey} from "@/components/liquid-glass/lanes/typography/specimen";
export function GlassNumberPreview(){
  const modes=["Count","Ticker","Digit swap"] as const;
  const [mode,setMode]=useState<(typeof modes)[number]>("Ticker"),[value,setValue]=useState(1248);
  return <TypeSpecimen title="Counter proof" actions={<>{modes.map(s=><TypeKey key={s} pressed={s===mode} onClick={()=>setMode(s)}>{s}</TypeKey>)}<TypeKey onClick={()=>setValue(v=>v===1248?9032:1248)}>Change value</TypeKey></>}>
    <div className="w-fit max-w-full text-3xl font-semibold tabular-nums">
      {mode==="Ticker"?<GlassNumberTicker value={value} startOnView={false}/>:mode==="Digit swap"?<GlassDigitSwap value={value}/>:<GlassNumber value={value} startOnView={false}/>}
    </div></TypeSpecimen>
}
export default GlassNumberPreview;
