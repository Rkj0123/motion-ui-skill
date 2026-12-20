"use client";

import { GlassGravityLetters } from "@/components/liquid-glass/glass-gravity-letters";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";

export function GlassGravityLettersPreview() {
  return <TypeSpecimen title="Letterpress · tap or press Space to drop type">
    <GlassGravityLetters className="h-36 w-full cursor-pointer rounded-xl border border-border bg-transparent" size={24} maxGlyphs={28} deviceTilt={false} />
  </TypeSpecimen>;
}
export default GlassGravityLettersPreview;
