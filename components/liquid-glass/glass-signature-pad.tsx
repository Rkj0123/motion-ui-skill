"use client";

import { type ComponentPropsWithRef } from "react";
import { SignaturePad } from "../motion/signature-pad";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/signature-pad";
export type GlassSignaturePadProps = ComponentPropsWithRef<typeof SignaturePad>;

export function GlassSignaturePad(props: GlassSignaturePadProps) {
  return <SignaturePad {...props}
      renderInkIndicator={state => state ? <InputFacet part="ink-pot" material="tinted" finish={state ? "good" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, width:"auto", height:"auto", borderRadius:"inherit", backgroundColor: 'currentColor' }} /> : null} />;
}

export default GlassSignaturePad;
