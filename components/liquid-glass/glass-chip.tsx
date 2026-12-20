"use client";

import { type ComponentPropsWithRef } from "react";
import { Chip } from "../motion/chip";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/chip";
export type GlassChipProps = ComponentPropsWithRef<typeof Chip>;

export function GlassChip(props: GlassChipProps) {
  return <Chip {...props}
      icon={<InputFacet part="selection-pin" finish={props.selected ? "active" : "neutral"} pulse={props.selected} style={{ width: 14, height: 14 }}>{props.icon}</InputFacet>} />;
}

export default GlassChip;
