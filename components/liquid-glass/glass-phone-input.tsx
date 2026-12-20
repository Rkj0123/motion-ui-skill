"use client";

import { type ComponentPropsWithRef } from "react";
import { PhoneInput } from "../motion/phone-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/phone-input";
export type GlassPhoneInputProps = ComponentPropsWithRef<typeof PhoneInput>;

export function GlassPhoneInput(props: GlassPhoneInputProps) {
  return <PhoneInput {...props}
      renderDialCode={(state, content) => <InputFacet part="dial-code" material="tinted" finish={"neutral"} pulse={state} style={{ width: "auto", minWidth: 23, height: 23, paddingInline: 5 }}>{content}</InputFacet>} />;
}

export default GlassPhoneInput;
