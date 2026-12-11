"use client";

import { type ComponentPropsWithRef } from "react";
import { Autocomplete } from "../motion/autocomplete";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/autocomplete";
export type GlassAutocompleteProps = ComponentPropsWithRef<typeof Autocomplete>;

export function GlassAutocomplete(props: GlassAutocompleteProps) {
  return <Autocomplete {...props}
      renderSearchLens={state => <InputFacet part="completion-rail" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: 8, bottom: 1, width: "auto", height: 3 }} />} />;
}

export default GlassAutocomplete;
