"use client";

import { type ComponentPropsWithRef } from "react";
import { ElasticSlider } from "../motion/elastic-slider";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/elastic-slider";
export type GlassElasticSliderProps = ComponentPropsWithRef<typeof ElasticSlider>;

export function GlassElasticSlider(props: GlassElasticSliderProps) {
  return <ElasticSlider {...props}
      renderElasticThumb={state => <InputFacet part="elastic-knob" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassElasticSlider;
