"use client";

import { type ComponentPropsWithRef } from "react";
import { Checkbox } from "../motion/checkbox";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/checkbox";
export type GlassCheckboxVariantProps = ComponentPropsWithRef<typeof Checkbox>;

export function GlassCheckboxVariant(props: GlassCheckboxVariantProps) {
  return <Checkbox {...props}
      renderIndicator={(on, glyph) => <InputFacet part="check-well" finish={on === "unchecked" ? "neutral" : "active"} pulse={on} style={{ width: "100%", height: "100%", borderRadius: 4 }}>{glyph}</InputFacet>} />;
}

export default GlassCheckboxVariant;
