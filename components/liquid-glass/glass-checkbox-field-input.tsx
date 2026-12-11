"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { CheckboxFieldInput } from "../inputs/checkbox-field-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/checkbox-field-input";
export type GlassCheckboxFieldInputProps = ComponentPropsWithoutRef<typeof CheckboxFieldInput>;

export const GlassCheckboxFieldInput = forwardRef<ComponentRef<typeof CheckboxFieldInput>, GlassCheckboxFieldInputProps>(function GlassCheckboxFieldInput(props, ref) {
  return <CheckboxFieldInput {...props} ref={ref}
      renderCheckWell={(state, content) => <InputFacet part="field-check" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: "100%", height: "100%", borderRadius:"inherit" }}>{content}</InputFacet>} />;
});

export default GlassCheckboxFieldInput;
