"use client";

import { type ComponentPropsWithRef } from "react";
import { RangeSlider } from "../motion/range-slider";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/range-slider";
export type GlassRangeSliderVariantProps = ComponentPropsWithRef<typeof RangeSlider>;

export function GlassRangeSliderVariant(props: GlassRangeSliderVariantProps) {
  return <RangeSlider {...props}
      renderThumb={on => <InputFacet part="range-edge" finish={on ? "active" : "neutral"} pulse={on} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", borderRadius: "inherit" }} />} />;
}

export default GlassRangeSliderVariant;
