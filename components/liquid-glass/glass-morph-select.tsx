"use client";

import { type ComponentPropsWithRef } from "react";
import { MorphSelect } from "../motion/morph-select";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/morph-select";
export type GlassMorphSelectProps = ComponentPropsWithRef<typeof MorphSelect>;

export function GlassMorphSelect(props: GlassMorphSelectProps) {
  return <MorphSelect {...props}
      renderMorphPane={state => <InputFacet part="morphing-body" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassMorphSelect;
