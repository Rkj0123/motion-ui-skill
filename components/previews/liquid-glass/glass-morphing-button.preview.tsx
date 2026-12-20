"use client";
import { useEffect, useRef, useState } from "react";
import { GlassMorphingButton } from "../../liquid-glass/glass-morphing-button";
export function GlassMorphingButtonPreview() {
  const [status,setStatus]=useState<"idle" | "loading" | "success" | "error">("idle");
  const timer=useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(()=>()=>clearTimeout(timer.current),[]);
  return <div className="relative isolate grid min-h-36 w-full min-w-0 place-items-center bg-slate-100 dark:bg-slate-900">
    <span aria-hidden className="absolute inset-x-0 top-[53%] h-1 bg-indigo-500/65" />
    <GlassMorphingButton status={status} idleText="Save draft" onClick={()=>{
      if(status==="loading")return;
      setStatus("loading");
      timer.current=setTimeout(()=>setStatus(status==="success" ? "error" : "success"),560);
    }} />
  </div>;
}
export default GlassMorphingButtonPreview;
