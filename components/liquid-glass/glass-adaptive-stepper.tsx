"use client";

import { type ComponentPropsWithRef } from "react";
import { AdaptiveStepperValue, AdaptiveStepper } from "../motion/adaptive-stepper";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/adaptive-stepper";
export { AdaptiveStepper as GlassAdaptiveStepper };
export type GlassAdaptiveStepperValueProps = ComponentPropsWithRef<typeof AdaptiveStepperValue>;

export function GlassAdaptiveStepperValue(props: GlassAdaptiveStepperValueProps) {
  return <AdaptiveStepperValue {...props}
      renderRegister={state => <InputFacet part="adaptive-register" material="tinted" finish={state > 0 ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default AdaptiveStepper;
