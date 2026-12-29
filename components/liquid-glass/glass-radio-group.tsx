"use client";

import { type ComponentPropsWithRef } from "react";
import { RadioGroup } from "../motion/radio-group";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/radio-group";
export type GlassRadioGroupProps = ComponentPropsWithRef<typeof RadioGroup>;

export function GlassRadioGroup(props: GlassRadioGroupProps) {
  return <RadioGroup {...props}
      renderMarker={state => <InputFacet part="radio-runner" material="clear" finish={"neutral"} pulse={state} style={{ position:"absolute", inset: 0, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassRadioGroup;
