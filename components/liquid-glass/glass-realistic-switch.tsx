"use client";

import { type ComponentPropsWithRef } from "react";
import { RealisticSwitch } from "../buttons/realistic-switch";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../buttons/realistic-switch";
export type GlassRealisticSwitchProps = ComponentPropsWithRef<typeof RealisticSwitch>;

export function GlassRealisticSwitch(props: GlassRealisticSwitchProps) {
  return <RealisticSwitch {...props}
      renderCap={state => <InputFacet part="rocker-cap" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, width:"auto", height:"auto", borderRadius: 'inherit' }} />} />;
}

export default GlassRealisticSwitch;
