"use client";

import { forwardRef } from "react";
import { InsetButton, type InsetButtonProps } from "../buttons/inset-button";
import { PressureFace } from "./lanes/buttons/pressure-face";

export type GlassInsetButtonProps = InsetButtonProps;

export const GlassInsetButton = forwardRef<HTMLButtonElement, GlassInsetButtonProps>(
  function GlassInsetButton({ children, ...props }, ref) {
    return (
      <InsetButton ref={ref} {...props} data-glass-host="" data-glass-tempo="quick">
        <PressureFace material="tinted" resting={{ bendMode: "bezel", rimShine: .37, inner: 1.34, bevel: .76, shadow: .18 }} depressed={{ inner: 1.9, rimShine: .61, shadow: .06 }} />
        {children}
      </InsetButton>
    );
  },
);
export default GlassInsetButton;
