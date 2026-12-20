"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { OtpBoxedInput } from "../otp/otp-boxed-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../otp/otp-boxed-input";
export type GlassOtpBoxedInputProps = ComponentPropsWithoutRef<typeof OtpBoxedInput>;

export const GlassOtpBoxedInput = forwardRef<ComponentRef<typeof OtpBoxedInput>, GlassOtpBoxedInputProps>(function GlassOtpBoxedInput(props, ref) {
  return <OtpBoxedInput {...props} ref={ref}
      renderCellMark={state => state === "focus" ? <InputFacet part="digit-bevel" material="tinted" finish={"active"} pulse={state} style={{ position:"absolute", insetInline: "8%", bottom: 1, width: "auto", height: 3 }} /> : null}
      renderVerificationBadge={(state, content) => <InputFacet part="verification-seal" material="tinted" finish={state > 0 ? "active" : "neutral"} pulse={state} style={{ width: "100%", height: "100%", borderRadius:"inherit" }}>{content}</InputFacet>} />;
});

export default GlassOtpBoxedInput;
