"use client";

import { forwardRef } from "react";
import { DepthOutlineButton, type DepthOutlineButtonProps } from "../buttons/depth-outline-button";
import { PressureFace } from "./lanes/buttons/pressure-face";

export type GlassDepthOutlineButtonProps = DepthOutlineButtonProps;

export const GlassDepthOutlineButton = forwardRef<HTMLButtonElement, GlassDepthOutlineButtonProps>(
  function GlassDepthOutlineButton({ children, ...props }, ref) {
    return (
      <DepthOutlineButton ref={ref} {...props} data-glass-host="" data-glass-tempo="quick">
        <PressureFace material="clear" tint={.31} resting={{ bendMode: "bezel", bendDepth: .52, rimShine: .84, outlineAlpha: .52, refraction: 1.5, tintColor: "#edf3f7" }} depressed={{ bendDepth: .29, refraction: 2.1, outlineAlpha: .78 }} />
        {children}
      </DepthOutlineButton>
    );
  },
);
export default GlassDepthOutlineButton;
