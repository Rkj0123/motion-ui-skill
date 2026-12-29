"use client";
import { useId } from "react";
import { GlassLabel } from "../../liquid-glass/glass-label";

export function GlassLabelPreview(){
  const id=useId();
  return <div className="mx-auto grid w-full min-w-0 max-w-xs gap-2">
    <GlassLabel htmlFor={id}>Project name</GlassLabel>
    <input id={id} placeholder="Glass studies" className="h-10 w-full rounded-lg border border-border bg-background px-3 text-foreground"/>
  </div>;
}
