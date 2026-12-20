"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { SwitchFieldInput } from "../inputs/switch-field-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/switch-field-input";
export type GlassSwitchFieldInputProps = ComponentPropsWithoutRef<typeof SwitchFieldInput>;

export const GlassSwitchFieldInput = forwardRef<ComponentRef<typeof SwitchFieldInput>, GlassSwitchFieldInputProps>(function GlassSwitchFieldInput(props, ref) {
  return <SwitchFieldInput {...props} ref={ref}
      renderThumb={state => <InputFacet part="field-switch-knob" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
});

export default GlassSwitchFieldInput;
