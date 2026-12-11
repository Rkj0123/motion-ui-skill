"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { PasswordFieldInput } from "../inputs/password-field-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/password-field-input";
export type GlassPasswordFieldInputProps = ComponentPropsWithoutRef<typeof PasswordFieldInput>;

export const GlassPasswordFieldInput = forwardRef<ComponentRef<typeof PasswordFieldInput>, GlassPasswordFieldInputProps>(function GlassPasswordFieldInput(props, ref) {
  return <PasswordFieldInput {...props} ref={ref}
      renderVisibilityKey={(state, content) => <InputFacet part="reveal-key" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>} />;
});

export default GlassPasswordFieldInput;
