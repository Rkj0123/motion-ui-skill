"use client";

import { type ComponentPropsWithRef } from "react";
import { InlineEdit } from "../motion/inline-edit";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/inline-edit";
export type GlassInlineEditProps = ComponentPropsWithRef<typeof InlineEdit>;

export function GlassInlineEdit(props: GlassInlineEditProps) {
  return <InlineEdit {...props}
      renderEditRail={state => <InputFacet part="edit-well" material="tinted" finish={state === "invalid" ? "invalid" : state === "editing" ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: "8%", bottom: 1, width: "auto", height: 3 }} />} />;
}

export default GlassInlineEdit;
