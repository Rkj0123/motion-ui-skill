"use client";

import { type ComponentPropsWithRef } from "react";
import { InputClearWithDissolve } from "../motion/input-clear-with-dissolve";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/input-clear-with-dissolve";
export type GlassInputClearWithDissolveProps = ComponentPropsWithRef<typeof InputClearWithDissolve>;

export function GlassInputClearWithDissolve(props: GlassInputClearWithDissolveProps) {
  return <InputClearWithDissolve {...props}
      renderClearIcon={(on, glyph) => <InputFacet part="erase-key" finish={on ? "active" : "neutral"} pulse={on} style={{ width: 23, height: 23 }}>{glyph}</InputFacet>} />;
}

export default GlassInputClearWithDissolve;
