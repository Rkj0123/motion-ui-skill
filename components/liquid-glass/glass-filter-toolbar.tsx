"use client";

import { type ComponentPropsWithRef } from "react";
import { FilterToolbar } from "../motion/filter-toolbar";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/filter-toolbar";
export type GlassFilterToolbarProps = ComponentPropsWithRef<typeof FilterToolbar>;

export function GlassFilterToolbar(props: GlassFilterToolbarProps) {
  return <FilterToolbar {...props}
      renderFilterRail={state => <InputFacet part="filter-rail" material="tinted" finish={state > 0 ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: 6, bottom: 1, width: "auto", height: 4 }} />} />;
}

export default GlassFilterToolbar;
