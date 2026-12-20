"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { PasswordStrength } from "../motion/password-strength";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/password-strength";
export type GlassPasswordStrengthProps = ComponentPropsWithoutRef<typeof PasswordStrength>;

export const GlassPasswordStrength = forwardRef<ComponentRef<typeof PasswordStrength>, GlassPasswordStrengthProps>(function GlassPasswordStrength(props, ref) {
  return <PasswordStrength {...props} ref={ref}
      renderStrengthFill={state => <InputFacet part="strength-cap" material="tinted" finish={state > 0 ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: "8%", bottom:0, width:"21%", height:3, left: (Math.max(0,state-1)*25+2)+"%", right: "auto" }} />} />;
});

export default GlassPasswordStrength;
