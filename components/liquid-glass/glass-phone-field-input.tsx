"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { PhoneFieldInput } from "../inputs/phone-field-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/phone-field-input";
export type GlassPhoneFieldInputProps = ComponentPropsWithoutRef<typeof PhoneFieldInput>;

export const GlassPhoneFieldInput = forwardRef<ComponentRef<typeof PhoneFieldInput>, GlassPhoneFieldInputProps>(function GlassPhoneFieldInput(props, ref) {
  return <PhoneFieldInput {...props} ref={ref}
      renderPrefix={(state, content) => <InputFacet part="country-stamp" material="tinted" finish={"neutral"} pulse={state} style={{ width: "auto", minWidth: 23, height: 23, paddingInline: 5 }}>{content}</InputFacet>} />;
});

export default GlassPhoneFieldInput;
