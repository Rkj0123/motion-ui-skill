"use client";

import { type ComponentPropsWithRef } from "react";
import { ToggleGroup } from "../motion/toggle-group";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/toggle-group";
export type GlassToggleGroupProps = ComponentPropsWithRef<typeof ToggleGroup>;

export function GlassToggleGroup(props: GlassToggleGroupProps) {
  return <ToggleGroup {...props}
      renderIndicator={on => on ? <InputFacet part="selection-rail" finish={"active"} pulse={on} style={{ position: "absolute", insetInline: "16%", bottom: 1, width: "auto", height: 3 }} /> : null} />;
}

export default GlassToggleGroup;
