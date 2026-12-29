"use client";

import { forwardRef } from "react";
import { SoftUiButton, type SoftUiButtonProps } from "../buttons/soft-ui-button";
import { PressureFace } from "./lanes/buttons/pressure-face";

export type GlassSoftUiButtonProps = SoftUiButtonProps;

export const GlassSoftUiButton = forwardRef<HTMLButtonElement, GlassSoftUiButtonProps>(
  function GlassSoftUiButton({ children, ...props }, ref) {
    return (
      <SoftUiButton ref={ref} {...props} data-glass-host="" data-glass-tempo="quick">
        <PressureFace material="tinted" resting={{ bendMode: "radial", reflection: .53, inner: .58, rim: .42, shadowSoftness: 1.55 }} depressed={{ inner: 1.65, reflection: .29, rim: .62, shadow: .2 }} />
        {children}
      </SoftUiButton>
    );
  },
);
export default GlassSoftUiButton;
