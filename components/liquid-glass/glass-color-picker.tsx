"use client";

import { type ComponentPropsWithRef } from "react";
import { ColorPicker } from "../motion/color-picker";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/color-picker";
export type GlassColorPickerProps = ComponentPropsWithRef<typeof ColorPicker>;

export function GlassColorPicker(props: GlassColorPickerProps) {
  return <ColorPicker {...props}
      renderSwatch={state => <InputFacet part="pigment-sample" material="tinted" finish={"neutral"} pulse={state} style={{ width: "100%", height: "100%", borderRadius:"inherit", backgroundColor: state }} />} />;
}

export default GlassColorPicker;
