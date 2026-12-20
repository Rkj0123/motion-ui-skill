"use client";

import { useRef, useState } from "react";
import { GlassSpotlightSearch } from "@/components/liquid-glass/glass-spotlight-search";
const items = [{id:"bridge",title:"Bridge survey",category:"Navigation"}, {id:"ridge",title:"North ridge",category:"Navigation"}, {id:"notes",title:"Field notes",category:"Documentation"}];

export function GlassSpotlightSearchPreview() {
  const [open,setOpen] = useState(false), [choice,setChoice] = useState("");
  const trigger = useRef<HTMLButtonElement>(null);
  return <div className="w-full min-w-0 max-w-sm space-y-2">
    <button type="button" className="rounded-full border border-border bg-card px-4 py-2 text-foreground" aria-haspopup="dialog" aria-expanded={open} ref={trigger} onClick={() => setOpen(true)}>Search notebook</button>
    <GlassSpotlightSearch open={open} onOpenChange={next => { setOpen(next); if (!next) trigger.current?.focus(); }} items={items} placeholder="Find a field note…" onSelect={item => setChoice(item.title)} />
    <p role="status" className="text-sm text-muted-foreground">{choice}</p>
  </div>;
}
export default GlassSpotlightSearchPreview;
