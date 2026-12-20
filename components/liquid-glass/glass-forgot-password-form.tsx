"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { ForgotPasswordForm } from "../forms/forgot-password-form";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../forms/forgot-password-form";
export type GlassForgotPasswordFormProps = ComponentPropsWithoutRef<typeof ForgotPasswordForm>;

export const GlassForgotPasswordForm = forwardRef<ComponentRef<typeof ForgotPasswordForm>, GlassForgotPasswordFormProps>(function GlassForgotPasswordForm(props, ref) {
  return <ForgotPasswordForm {...props} ref={ref}
      renderFormSurface={state => <InputFacet part="forgot-password-form-pane" material="tinted" finish={state === "invalid" ? "invalid" : state === "busy" ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius: "inherit", boxShadow: "inset 0 1px 2px #ffffffba, inset 0 -2px 3px #19324a40" }} />}
      renderSubmitCap={(state, content) => <InputFacet part="forgot-password-form-key" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: "auto", minWidth: 23, height: 23, paddingInline:10, backgroundColor:"color-mix(in srgb, currentColor 12%, transparent)", minHeight:28 }}>{content}</InputFacet>} />;
});

export default GlassForgotPasswordForm;
