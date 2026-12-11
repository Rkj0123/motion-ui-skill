"use client";

import { type ComponentPropsWithRef } from "react";
import { IOSSearchBar } from "../craft/ios-search-bar";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../craft/ios-search-bar";
export type GlassIosSearchBarProps = ComponentPropsWithRef<typeof IOSSearchBar>;

export function GlassIosSearchBar(props: GlassIosSearchBarProps) {
  return <IOSSearchBar {...props}
      renderSearchEdge={state => <InputFacet part="ios-query-line" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: 9, bottom: 1, width: "auto", height: 3 }} />} />;
}

export default GlassIosSearchBar;
