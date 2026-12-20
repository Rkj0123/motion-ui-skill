"use client";

import { useState } from "react";
import { GlassSelectVariant as Select, GlassSelectVariantContent as SelectContent, SelectItem, GlassSelectVariantTrigger as SelectTrigger, SelectValue } from "../../liquid-glass/glass-select-variant";

export function GlassSelectVariantPreview() {
  const [value, setValue] = useState("next");
  return (
    <div className="w-full max-w-56">
      <Select value={value} onValueChange={setValue}>
        <SelectTrigger>
          <SelectValue placeholder="Pick a framework" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="next">Next.js</SelectItem>
          <SelectItem value="remix">Remix</SelectItem>
          <SelectItem value="astro">Astro</SelectItem>
          <SelectItem value="vite">Vite</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
