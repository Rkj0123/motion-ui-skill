"use client";

import { useReducedMotion } from "motion/react";
import { GlassLayer, type GlassOptics } from "../../glass-layer";
import styles from "./ink-facet.module.css";

const cuts = {
  gauge: {bendDepth:.55,refraction:1.55,zoom:1.025,rimShine:.74},
  seal:  {bendDepth:.76,refraction:1.75,zoom:1.06,rimShine:.87},
  rail:  {bendDepth:.76,refraction:1.85,zoom:1.08,rimShine:.9},
  edge:  {bendDepth:.85,refraction:1.92,zoom:1.06,rimShine:.84},
  hinge: {bendDepth:.81,refraction:1.72,zoom:1.045,rimShine:.73},
  floor: {bendDepth:.44,refraction:1.61,zoom:1.025,rimShine:.75},
  focus: {bendDepth:.43,refraction:1.48,zoom:1.01,rimShine:.68},
  strip: {bendDepth:.61,refraction:1.66,zoom:1.04,rimShine:.7},
} satisfies Record<string,GlassOptics>;
export type InkCut = keyof typeof cuts;
const tune = Object.fromEntries(Object.entries(cuts).map(([id,cut])=>[id,[false,true].map(active=>({
  ...cut,bendMode:"bezel",refraction:cut.refraction+(active ? .21 : 0),frostMix:.35,
  rimShine:Math.min(.96,cut.rimShine+(active ? .1 : 0)),borderAlpha:.26,outlineAlpha:.095,
  dark:{tint:.09,borderAlpha:.45,outlineAlpha:.16},
} satisfies GlassOptics))])) as Record<InkCut,GlassOptics[]>;

/** A glass accent on a particular typographic part, never a second copy of its text. */
export function InkFacet({part,cut="gauge",response,engaged=false}:{
  part:string;cut?:InkCut;response?:unknown;engaged?:boolean;
}) {
  const reduce=useReducedMotion();
  return <span aria-hidden="true" data-glass-host="" data-ink-facet={part} data-cut={cut}
    data-engaged={engaged || undefined} className={styles.facet}>
    <GlassLayer backdrop="[data-ink-stage]" except="input,textarea,[contenteditable=true],[data-ink-facet],[data-motion-ink-site]:not([data-ink-sample])" material="clear" swell={false} pull={false} live={false} tint={.12}
      blur={cut === "gauge" ? .65 : .32} optics={tune[cut][engaged?1:0]} pulse={reduce?undefined:response} pulseHold={.09}/>
  </span>;
}
