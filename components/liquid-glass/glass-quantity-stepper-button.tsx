"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { QuantityStepperButton } from "../buttons/quantity-stepper-button";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../buttons/quantity-stepper-button";
export type GlassQuantityStepperButtonProps = ComponentPropsWithoutRef<typeof QuantityStepperButton>;

export const GlassQuantityStepperButton = forwardRef<ComponentRef<typeof QuantityStepperButton>, GlassQuantityStepperButtonProps>(function GlassQuantityStepperButton(props, ref) {
  return <QuantityStepperButton {...props} ref={ref}
      renderValue={(on, glyph) => <InputFacet part="quantity-window" finish={"neutral"} pulse={on} style={{ minWidth: 24, width: "auto", height: 25, paddingInline: 5, borderRadius: 6 }}>{glyph}</InputFacet>} />;
});

export default GlassQuantityStepperButton;
