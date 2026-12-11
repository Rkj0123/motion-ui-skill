"use client";
import {useState} from "react";
import {GlassTextAnimation} from "@/components/liquid-glass/glass-text-animation";
import {TypeSpecimen,TypeKey} from "@/components/liquid-glass/lanes/typography/specimen";
export function GlassTextAnimationPreview(){
  const modes=["Reveal","Color","Shimmer","Cascade","Decode"] as const;
  const [mode,setMode]=useState<(typeof modes)[number]>("Color"),[version,setVersion]=useState(0);
  const words=version%2?["water","light"]:["ink","glass"];
  return <TypeSpecimen title="Type in motion" actions={<>{modes.map(m=><TypeKey pressed={mode===m} key={m} onClick={()=>{setMode(m);setVersion(v=>v+1)}}>{m}</TypeKey>)}<TypeKey onClick={()=>setVersion(v=>v+1)}>Replay</TypeKey></>}>
    <div className="text-2xl font-semibold" key={version}>
    {mode==="Reveal"?<GlassTextAnimation text={words.join(" + ")}/>:mode==="Color"?<GlassTextAnimation effect="chromatic" prefix="Made of" words={words} />:
    mode==="Shimmer"?<GlassTextAnimation effect="shimmer">{words.join(" + ")}</GlassTextAnimation>:mode==="Cascade"?<GlassTextAnimation effect="cascade" text={words.join(" + ")}/>:<GlassTextAnimation effect="scramble" text={words.join(" + ")}/>}
    </div></TypeSpecimen>
}
export default GlassTextAnimationPreview;
