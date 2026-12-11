"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { SearchField } from "../motion/search-field";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/search-field";
export type GlassSearchFieldProps = ComponentPropsWithoutRef<typeof SearchField>;

export const GlassSearchField = forwardRef<ComponentRef<typeof SearchField>, GlassSearchFieldProps>(function GlassSearchField(props, ref) {
  return <SearchField {...props} ref={ref}
      renderSearchIcon={(on, glyph) => <InputFacet part="query-loupe" finish={on ? "active" : "neutral"} pulse={on} style={{ width: 23, height: 23 }}>{glyph}</InputFacet>} />;
});

export default GlassSearchField;
