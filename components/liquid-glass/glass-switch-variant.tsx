"use client";

import { type ComponentPropsWithRef } from "react";
import { Switch } from "../motion/switch";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/switch";
export type GlassSwitchVariantProps = ComponentPropsWithRef<typeof Switch>;

export function GlassSwitchVariant(props: GlassSwitchVariantProps) {
  return <Switch {...props}
      renderThumb={(on, glyph) => <InputFacet part="switch-knob" finish={on ? "active" : "neutral"} pulse={on} style={{ width: "100%", height: "100%" }}>{glyph}</InputFacet>} />;
}

export default GlassSwitchVariant;
