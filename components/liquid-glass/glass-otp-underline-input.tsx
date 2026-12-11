"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { OtpUnderlineInput } from "../otp/otp-underline-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../otp/otp-underline-input";
export type GlassOtpUnderlineInputProps = ComponentPropsWithoutRef<typeof OtpUnderlineInput>;

export const GlassOtpUnderlineInput = forwardRef<ComponentRef<typeof OtpUnderlineInput>, GlassOtpUnderlineInputProps>(function GlassOtpUnderlineInput(props, ref) {
  return <OtpUnderlineInput {...props} ref={ref}
      renderUnderline={state => <InputFacet part="code-underline" material="tinted" finish={state === "error" ? "invalid" : state === "filled" ? "good" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: 0, bottom: 0, width: "auto", height: 3 }} />} />;
});

export default GlassOtpUnderlineInput;
