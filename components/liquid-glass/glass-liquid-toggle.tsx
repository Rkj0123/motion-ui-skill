"use client";

import { type ComponentPropsWithRef } from "react";
import { LiquidToggle } from "../craft/liquid-toggle";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../craft/liquid-toggle";
export type GlassLiquidToggleProps = ComponentPropsWithRef<typeof LiquidToggle>;

export function GlassLiquidToggle(props: GlassLiquidToggleProps) {
  return <LiquidToggle {...props}
      renderTrackWell={state => <InputFacet part="liquid-track" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassLiquidToggle;
