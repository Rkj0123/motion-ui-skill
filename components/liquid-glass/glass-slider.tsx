"use client";

import { type ComponentPropsWithRef } from "react";
import { Slider } from "../motion/slider";
import { InputFacet } from "./lanes/inputs/facet";
import type { SliderProps, SliderValue } from "../motion/slider";

export * from "../motion/slider";
export type GlassSliderProps = ComponentPropsWithRef<typeof Slider>;

export function GlassSlider<T extends SliderValue = number>(props: SliderProps<T>) {
  return <Slider {...props}
      renderFill={state => <InputFacet part="value-reservoir" material="clear" finish={"neutral"} pulse={state} style={{ position:"absolute", inset: 0, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassSlider;
