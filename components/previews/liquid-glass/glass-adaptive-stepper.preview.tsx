"use client";

import { GlassAdaptiveStepper as AdaptiveStepper, AdaptiveStepperDecrement, AdaptiveStepperIncrement, GlassAdaptiveStepperValue as AdaptiveStepperValue } from "../../liquid-glass/glass-adaptive-stepper";

export function GlassAdaptiveStepperPreview() {
  return (
    <div className="flex min-h-[320px] w-full items-center justify-center px-4">
      <AdaptiveStepper defaultValue={2} min={0} max={3} aria-label="Guests">
        <AdaptiveStepperDecrement />
        <AdaptiveStepperValue />
        <AdaptiveStepperIncrement />
      </AdaptiveStepper>
    </div>
  );
}
