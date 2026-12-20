"use client";
import { useState } from "react";
import { Check, Clock3 } from "lucide-react";
import { GlassBadgeVariant } from "@/components/liquid-glass/glass-badge-variant";
export function GlassBadgeVariantPreview() {
  const [done,setDone] = useState(false);
  return <div className="flex w-full min-w-0 flex-wrap items-center justify-center gap-4"><GlassBadgeVariant tone={done ? "success" : "info"} icon={done ? <Check size={12}/> : <Clock3 size={12}/>}>{done ? "Delivered" : "Queued"}</GlassBadgeVariant>
    <button type="button" className="rounded border border-border px-3 py-1.5 text-sm" onClick={()=>setDone(v=>!v)}>{done ? "Queue again" : "Deliver"}</button></div>;
}
