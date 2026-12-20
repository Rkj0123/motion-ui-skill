"use client";

import { type ComponentPropsWithRef } from "react";
import { WheelPicker } from "../motion/wheel-picker";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/wheel-picker";
export type GlassWheelPickerProps = ComponentPropsWithRef<typeof WheelPicker>;

export function GlassWheelPicker(props: GlassWheelPickerProps) {
  return <WheelPicker {...props}
      renderSelectionBand={state => <InputFacet part="drum-index" material="tinted" finish={state > 0 ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: "8%", bottom: 1, width: "auto", height: 3 }} />} />;
}

export default GlassWheelPicker;
