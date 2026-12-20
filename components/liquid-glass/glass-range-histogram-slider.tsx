"use client";

import { type ComponentPropsWithRef } from "react";
import { RangeHistogramSlider } from "../motion/range-histogram-slider";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/range-histogram-slider";
export type GlassRangeHistogramSliderProps = ComponentPropsWithRef<typeof RangeHistogramSlider>;

export function GlassRangeHistogramSlider(props: GlassRangeHistogramSliderProps) {
  return <RangeHistogramSlider {...props}
      renderRangeFill={state => <InputFacet part="distribution-window" material="clear" finish={"neutral"} pulse={state} style={{ position:"absolute", inset: 0, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassRangeHistogramSlider;
