"use client";

import { useState } from "react";
import { GlassSidebar, SidebarTrigger } from "@/components/liquid-glass/glass-sidebar";
const sections = [{ title:"Notebook", items:[{id:"overview",label:"Overview"}, {id:"entries",label:"Entries", children:[{id:"field",label:"Field notes"},{id:"studio",label:"Studio notes"}]}] }];
export function GlassSidebarPreview() {
  const [active,setActive] = useState("overview"), [open,setOpen] = useState(false);
  return <div className="flex min-h-40 w-full min-w-0 max-w-md items-start gap-3 rounded-xl border border-border bg-card p-2">
    <SidebarTrigger aria-label="Open notebook navigation" onClick={() => setOpen(true)}/>
    <GlassSidebar sections={sections} activeId={active} mobileOpen={open} onMobileOpenChange={setOpen} onActiveChange={setActive}/>
    <span role="status" className="my-2 min-w-0 break-words text-sm text-muted-foreground">{active}</span>
  </div>;
}
export default GlassSidebarPreview;
