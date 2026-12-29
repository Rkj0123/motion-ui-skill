"use client";

import { forwardRef } from "react";
import { ThreeDButton, type ThreeDButtonProps } from "../buttons/three-d-button";
import { PressureFace } from "./lanes/buttons/pressure-face";

export type GlassThreeDButtonProps = ThreeDButtonProps;

export const GlassThreeDButton = forwardRef<HTMLButtonElement, GlassThreeDButtonProps>(
  function GlassThreeDButton({ children, ...props }, ref) {
    return (
      <ThreeDButton ref={ref} {...props} data-glass-host="" data-glass-tempo="quick">
        <PressureFace material="tinted" resting={{ bendMode: "bezel", bendDepth: .72, rimShine: .72, shadow: .78, shadowOffset: 1.3 }} depressed={{ bendDepth: .45, shadowOffset: .24, shadow: .27 }} />
        {children}
      </ThreeDButton>
    );
  },
);
export default GlassThreeDButton;
