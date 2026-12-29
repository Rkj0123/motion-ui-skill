"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { SlateChipSwitch } from "../buttons/slate-chip-switch";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../buttons/slate-chip-switch";
export type GlassSlateChipSwitchProps = ComponentPropsWithoutRef<typeof SlateChipSwitch>;

export const GlassSlateChipSwitch = forwardRef<ComponentRef<typeof SlateChipSwitch>, GlassSlateChipSwitchProps>(function GlassSlateChipSwitch(props, ref) {
  return <SlateChipSwitch {...props} ref={ref}
      renderThumb={on => <InputFacet part="slate-chip" finish={on ? "active" : "neutral"} pulse={on} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: "inherit" }} />} />;
});

export default GlassSlateChipSwitch;
