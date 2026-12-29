"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { ScrubInput } from "../motion/scrub-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/scrub-input";
export type GlassScrubInputProps = ComponentPropsWithoutRef<typeof ScrubInput>;

export const GlassScrubInput = forwardRef<ComponentRef<typeof ScrubInput>, GlassScrubInputProps>(function GlassScrubInput(props, ref) {
  return <ScrubInput {...props} ref={ref}
      renderScrubWell={state => <InputFacet part="scrub-body" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
});

export default GlassScrubInput;
