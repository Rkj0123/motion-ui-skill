"use client";

import { useState } from "react";
import { GlassMenubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarSeparator, MenubarSub, MenubarSubTrigger, MenubarSubContent } from "@/components/liquid-glass/glass-menubar";

export function GlassMenubarPreview() {
  const [paper, setPaper] = useState("Plain");
  const [note, setNote] = useState("Field notes");
  return <div className="w-full min-w-0 max-w-sm space-y-3 text-foreground">
    <GlassMenubar aria-label="Notebook">
      <MenubarMenu><MenubarTrigger>File</MenubarTrigger><MenubarContent>
        <MenubarItem onSelect={() => setNote("Untitled note")}>New note</MenubarItem>
        <MenubarItem onSelect={() => setNote("Field notes · copy")}>Duplicate</MenubarItem>
        <MenubarSeparator/><MenubarItem disabled>Print</MenubarItem>
      </MenubarContent></MenubarMenu>
      <MenubarMenu><MenubarTrigger>View</MenubarTrigger><MenubarContent>
        <MenubarSub><MenubarSubTrigger>Paper</MenubarSubTrigger><MenubarSubContent>
          {["Plain","Ruled","Dotted"].map(p => <MenubarItem key={p} onSelect={() => setPaper(p)}>{p}</MenubarItem>)}
        </MenubarSubContent></MenubarSub>
      </MenubarContent></MenubarMenu>
    </GlassMenubar>
    <div aria-live="polite" className="min-h-24 rounded-xl border border-border bg-card p-4"><span className="text-xs text-muted-foreground">{paper} paper</span><p className="mt-1 font-serif text-2xl">{note}</p></div>
  </div>;
}
export default GlassMenubarPreview;
