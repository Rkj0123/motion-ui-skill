"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { SearchInput } from "../inputs/search-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/search-input";
export type GlassSearchInputProps = ComponentPropsWithoutRef<typeof SearchInput>;

export const GlassSearchInput = forwardRef<ComponentRef<typeof SearchInput>, GlassSearchInputProps>(function GlassSearchInput(props, ref) {
  return <SearchInput {...props} ref={ref}
      renderQueryEdge={state => <InputFacet part="query-edge" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: "8%", bottom: 1, width: "auto", height: 3 }} />} />;
});

export default GlassSearchInput;
