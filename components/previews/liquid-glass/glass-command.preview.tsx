"use client";

import { useState } from "react";
import { GlassCommand, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/liquid-glass/glass-command";

export function GlassCommandPreview() {
  const [picked, setPicked] = useState("");
  return <div className="w-full min-w-0 max-w-sm space-y-2">
    <GlassCommand label="Jump to a notebook" className="border border-border shadow-sm">
      <CommandInput placeholder="Find a notebook…" />
      <CommandList><CommandEmpty>No matching notebook.</CommandEmpty><CommandGroup heading="Notebooks">
        {["Garden log","Night observations","Weather records"].map(name => <CommandItem key={name} onSelect={() => setPicked(name)}>{name}</CommandItem>)}
      </CommandGroup></CommandList>
    </GlassCommand>
    <p role="status" className="min-h-5 text-sm text-muted-foreground">{picked ? "Opened: " + picked : "Use ↑ or ↓, then Enter."}</p>
  </div>;
}
export default GlassCommandPreview;
