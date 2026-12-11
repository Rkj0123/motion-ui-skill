"use client";

import { type ComponentPropsWithRef } from "react";
import { ExpandingSearch } from "../motion/expanding-search";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/expanding-search";
export type GlassExpandingSearchProps = ComponentPropsWithRef<typeof ExpandingSearch>;

export function GlassExpandingSearch(props: GlassExpandingSearchProps) {
  return <ExpandingSearch {...props}
      renderSearchShell={state => <InputFacet part="expanding-shell" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassExpandingSearch;
