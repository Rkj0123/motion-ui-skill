"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { TextareaFieldInput } from "../inputs/textarea-field-input";
import { InputFacet } from "./lanes/inputs/facet";
import { InputWell } from "./lanes/inputs/facet";

export * from "../inputs/textarea-field-input";
export type GlassTextareaFieldInputProps = ComponentPropsWithoutRef<typeof TextareaFieldInput>;

export const GlassTextareaFieldInput = forwardRef<ComponentRef<typeof TextareaFieldInput>, GlassTextareaFieldInputProps>(function GlassTextareaFieldInput(props, ref) {
  return <TextareaFieldInput {...props} ref={ref}
      renderTextarea={(invalid, textarea) => <InputWell part="writing-well" invalid={invalid}>{textarea}</InputWell>}
      renderCount={(state, content) => <InputFacet part="character-counter" material="tinted" finish={state ? "invalid" : "neutral"} pulse={state} style={{ width: "auto", height: "auto", minWidth: 16, minHeight: 17, paddingInline: 3, borderRadius: 5 }}>{content}</InputFacet>} />;
});

export default GlassTextareaFieldInput;
