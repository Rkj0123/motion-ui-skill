"use client";

import { GlassTextReveal, type GlassTextRevealProps } from "./glass-text-reveal";
import { GlassTextShimmer, type GlassTextShimmerProps } from "./glass-text-shimmer";
import { GlassChromaticTextReveal, type GlassChromaticTextRevealProps } from "./lanes/typography/chromatic-text-reveal";
import { GlassTextCascade, type GlassTextCascadeProps } from "./lanes/typography/text-cascade";
import { GlassTextScramble, type GlassTextScrambleProps } from "./lanes/typography/text-scramble";

export { GlassTextReveal as TextReveal, GlassTextShimmer as TextShimmer, GlassChromaticTextReveal,
  GlassChromaticTextReveal as ChromaticTextReveal, GlassTextCascade, GlassTextCascade as TextCascade,
  GlassTextScramble, GlassTextScramble as TextScramble };
export type { GlassChromaticTextRevealProps, GlassTextCascadeProps, GlassTextScrambleProps };
export type GlassTextAnimationProps =
  | ({ effect?: "reveal" } & GlassTextRevealProps)
  | ({ effect: "chromatic" } & GlassChromaticTextRevealProps)
  | ({ effect: "shimmer" } & GlassTextShimmerProps)
  | ({ effect: "cascade" } & GlassTextCascadeProps)
  | ({ effect: "scramble" } & GlassTextScrambleProps);

export function GlassTextAnimation(props:GlassTextAnimationProps) {
  switch (props.effect) {
    case "chromatic": { const {effect,...rest}=props; return <GlassChromaticTextReveal {...rest}/>; }
    case "shimmer": { const {effect,...rest}=props; return <GlassTextShimmer {...rest}/>; }
    case "cascade": { const {effect,...rest}=props; return <GlassTextCascade {...rest}/>; }
    case "scramble": { const {effect,...rest}=props; return <GlassTextScramble {...rest}/>; }
    default: { const {effect,...rest}=props; return <GlassTextReveal {...rest}/>; }
  }
}
export default GlassTextAnimation;
