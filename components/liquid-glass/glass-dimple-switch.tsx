"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { DimpleSwitch } from "../buttons/dimple-switch";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../buttons/dimple-switch";
export type GlassDimpleSwitchProps = ComponentPropsWithoutRef<typeof DimpleSwitch>;

export const GlassDimpleSwitch = forwardRef<ComponentRef<typeof DimpleSwitch>, GlassDimpleSwitchProps>(function GlassDimpleSwitch(props, ref) {
  return <DimpleSwitch {...props} ref={ref}
      renderKnob={on => <InputFacet part="dimple-crown" finish={on ? "active" : "neutral"} pulse={on} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: "inherit" }} />} />;
});

export default GlassDimpleSwitch;
