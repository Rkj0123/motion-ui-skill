"use client";

import { type ComponentPropsWithRef } from "react";
import { RadioGroupItem, RadioGroup } from "../motion/radio";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/radio";
export { RadioGroup as GlassRadio };
export type GlassRadioItemProps = ComponentPropsWithRef<typeof RadioGroupItem>;

export function GlassRadioItem(props: GlassRadioItemProps) {
  return <RadioGroupItem {...props}
      renderIndicator={on => on ? <InputFacet part="radio-lens" finish={"active"} pulse={on} style={{ position: "absolute", inset: "22%", width: "auto", height: "auto" }} /> : null} />;
}

export default RadioGroup;
