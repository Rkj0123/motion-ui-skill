"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { RadioGroupFieldInput } from "../inputs/radio-group-field-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/radio-group-field-input";
export type GlassRadioGroupFieldInputProps = ComponentPropsWithoutRef<typeof RadioGroupFieldInput>;

export const GlassRadioGroupFieldInput = forwardRef<ComponentRef<typeof RadioGroupFieldInput>, GlassRadioGroupFieldInputProps>(function GlassRadioGroupFieldInput(props, ref) {
  return <RadioGroupFieldInput {...props} ref={ref}
      renderSelection={state => state ? <InputFacet part="choice-core" material="tinted" finish={state ? "good" : "neutral"} pulse={state} style={{ width: "100%", height: "100%", borderRadius:"inherit" }} /> : null}
      renderChoiceSurface={state => <InputFacet part="choices-panel" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius: 12 }} />} />;
});

export default GlassRadioGroupFieldInput;
