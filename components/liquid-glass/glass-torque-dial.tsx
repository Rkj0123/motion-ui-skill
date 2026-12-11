"use client";

import { type ComponentPropsWithRef } from "react";
import { TorqueDial } from "../craft/torque-dial";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../craft/torque-dial";
export type GlassTorqueDialProps = ComponentPropsWithRef<typeof TorqueDial>;

export function GlassTorqueDial(props: GlassTorqueDialProps) {
  return <TorqueDial {...props}
      renderDialIndex={state => <InputFacet part="torque-index" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassTorqueDial;
