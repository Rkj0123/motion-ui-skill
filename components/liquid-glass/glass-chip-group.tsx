"use client";

import { type ComponentPropsWithRef } from "react";
import { ChipGroup } from "../motion/chip-group";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/chip-group";
export type GlassChipGroupProps = ComponentPropsWithRef<typeof ChipGroup>;

export function GlassChipGroup(props: GlassChipGroupProps) {
  return <ChipGroup {...props}
      renderGroupRail={state => <InputFacet part="chip-group-rail" material="tinted" finish={state > 0 ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: 3, bottom: -2, width: state ? Math.min(90, 10 + state * 12) + '%' : '10%', height: 3 }} />} />;
}

export default GlassChipGroup;
