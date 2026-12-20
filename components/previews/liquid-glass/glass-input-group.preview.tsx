"use client";

import { useId } from "react";
import { GlassInputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from "../../liquid-glass/glass-input-group";

export function GlassInputGroupPreview() {
  const id=useId();
  return <div className="mx-auto grid w-full min-w-0 max-w-xs gap-2">
    <label htmlFor={id} className="text-sm font-medium">Project link</label>
    <GlassInputGroup>
      <InputGroupAddon align="inline-start"><InputGroupText>https://</InputGroupText></InputGroupAddon>
      <InputGroupInput id={id} placeholder="example.com" />
    </GlassInputGroup>
  </div>;
}
