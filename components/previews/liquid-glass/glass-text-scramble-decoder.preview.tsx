"use client";

import { GlassTextScrambleDecoder } from "@/components/liquid-glass/glass-text-scramble-decoder";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";

export function GlassTextScrambleDecoderPreview() {
  return <TypeSpecimen title="Decoder · reveal the proof">
    <GlassTextScrambleDecoder trigger="manual" duration={620} replayLabel="Decode message" text="PLATE 037" className="text-2xl font-mono" />
  </TypeSpecimen>;
}
export default GlassTextScrambleDecoderPreview;
