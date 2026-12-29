"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { TextFieldInput } from "../inputs/text-field-input";
import { InputFacet } from "./lanes/inputs/facet";
import { InputWell } from "./lanes/inputs/facet";

export * from "../inputs/text-field-input";
export type GlassTextFieldInputProps = ComponentPropsWithoutRef<typeof TextFieldInput>;

export const GlassTextFieldInput = forwardRef<ComponentRef<typeof TextFieldInput>, GlassTextFieldInputProps>(function GlassTextFieldInput(props, ref) {
  return <TextFieldInput {...props} ref={ref}
      renderControl={(invalid, input) => <InputWell part="text-well" invalid={invalid}>{input}</InputWell>} />;
});

export default GlassTextFieldInput;
