"use client";

import { type ComponentPropsWithRef } from "react";
import { InputOTPSlot, InputOTP } from "../craft/input-otp";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../craft/input-otp";
export { InputOTP as GlassInputOtp };
export type GlassInputOtpSlotProps = ComponentPropsWithRef<typeof InputOTPSlot>;

export function GlassInputOtpSlot(props: GlassInputOtpSlotProps) {
  return <InputOTPSlot {...props}
      renderSlotEdge={state => <InputFacet part="otp-slot" material="tinted" finish={state === "active" ? "active" : state === "filled" ? "good" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: "8%", bottom: 1, width: "auto", height: 3 }} />} />;
}

export default InputOTP;
