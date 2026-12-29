"use client";

import { forwardRef } from "react";
import { ThreeDIconButton, type ThreeDIconButtonProps } from "../buttons/three-d-icon-button";
import { PressureFace } from "./lanes/buttons/pressure-face";

export type GlassThreeDIconButtonProps = ThreeDIconButtonProps;

export const GlassThreeDIconButton = forwardRef<HTMLButtonElement, GlassThreeDIconButtonProps>(
  function GlassThreeDIconButton({ children, ...props }, ref) {
    return (
      <ThreeDIconButton ref={ref} {...props} data-glass-host="" data-glass-tempo="quick">
        <PressureFace material="tinted" resting={{ bendMode: "bezel", bendDepth: .66, rimShine: .7, bevel: 1.24 }} depressed={{ bendDepth: .35, bevel: .65, rimShine: 1.0 }} />
        {children}
      </ThreeDIconButton>
    );
  },
);
export default GlassThreeDIconButton;
