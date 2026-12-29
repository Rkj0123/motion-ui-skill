"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { PasswordField } from "../motion/password-field";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/password-field";
export type GlassPasswordFieldProps = ComponentPropsWithoutRef<typeof PasswordField>;

export const GlassPasswordField = forwardRef<ComponentRef<typeof PasswordField>, GlassPasswordFieldProps>(function GlassPasswordField(props, ref) {
  return <PasswordField {...props} ref={ref}
      renderRevealKey={(state, content) => <InputFacet part="privacy-key" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>} />;
});

export default GlassPasswordField;
