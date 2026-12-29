"use client";
import { useId } from "react";
import { GlassField, FieldLabel, FieldDescription } from "../../liquid-glass/glass-field";

export function GlassFieldPreview(){
  const id=useId();
  return <GlassField className="mx-auto w-full min-w-0 max-w-xs">
    <FieldLabel htmlFor={id}>Display name</FieldLabel>
    <input id={id} aria-describedby={id+"-hint"} placeholder="Mira" className="h-10 w-full rounded-lg border border-border bg-background px-3 text-foreground" />
    <FieldDescription id={id+"-hint"}>Shown next to your comments.</FieldDescription>
  </GlassField>;
}
