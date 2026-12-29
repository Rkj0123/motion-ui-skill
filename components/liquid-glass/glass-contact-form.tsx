"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { ContactForm } from "../forms/contact-form";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../forms/contact-form";
export type GlassContactFormProps = ComponentPropsWithoutRef<typeof ContactForm>;

export const GlassContactForm = forwardRef<ComponentRef<typeof ContactForm>, GlassContactFormProps>(function GlassContactForm(props, ref) {
  return <ContactForm {...props} ref={ref}
      renderFormSurface={state => <InputFacet part="contact-form-pane" material="tinted" finish={state === "invalid" ? "invalid" : state === "busy" ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius: "inherit", boxShadow: "inset 0 1px 2px #ffffffba, inset 0 -2px 3px #19324a40" }} />}
      renderSubmitCap={(state, content) => <InputFacet part="contact-form-key" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: "auto", minWidth: 23, height: 23, paddingInline:10, backgroundColor:"color-mix(in srgb, currentColor 12%, transparent)", minHeight:28 }}>{content}</InputFacet>} />;
});

export default GlassContactForm;
