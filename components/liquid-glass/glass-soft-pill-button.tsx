"use client";

import { forwardRef } from "react";
import { SoftPillButton, type SoftPillButtonProps } from "../buttons/soft-pill-button";
import { PressureFace } from "./lanes/buttons/pressure-face";

export type GlassSoftPillButtonProps = SoftPillButtonProps;

export const GlassSoftPillButton = forwardRef<HTMLButtonElement, GlassSoftPillButtonProps>(
  function GlassSoftPillButton({ children, ...props }, ref) {
    return (
      <SoftPillButton ref={ref} {...props} data-glass-host="" data-glass-tempo="quick">
        <PressureFace material="tinted" resting={{ bendMode: "bezel", rimShine: .61, bendDepth: .85, shadow: .7, shadowSoftness: 1.6 }} depressed={{ shadow: .23, shadowOffset: .25, bendDepth: .64 }} />
        {children}
      </SoftPillButton>
    );
  },
);
export default GlassSoftPillButton;
