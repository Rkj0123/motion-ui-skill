"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { FloatingLabelFieldInput } from "../inputs/floating-label-field-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/floating-label-field-input";
export type GlassFloatingLabelFieldInputProps = ComponentPropsWithoutRef<typeof FloatingLabelFieldInput>;

export const GlassFloatingLabelFieldInput = forwardRef<ComponentRef<typeof FloatingLabelFieldInput>, GlassFloatingLabelFieldInputProps>(function GlassFloatingLabelFieldInput(props, ref) {
  return <FloatingLabelFieldInput {...props} ref={ref}
      renderLabelPin={state => <InputFacet part="float-pin" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: state ? 15 : 6, height: 4, marginInlineStart: 5 }} />} />;
});

export default GlassFloatingLabelFieldInput;
