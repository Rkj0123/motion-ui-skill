"use client";

import { type ComponentPropsWithRef } from "react";
import { TagInput } from "../motion/tag-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/tag-input";
export type GlassTagInputProps = ComponentPropsWithRef<typeof TagInput>;

export function GlassTagInput(props: GlassTagInputProps) {
  return <TagInput {...props}
      renderTagFace={(state, content) => state ? <InputFacet part="token-face" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: "auto", height: "auto", minWidth: 16, minHeight: 17, paddingInline: 3, borderRadius: 5 }}>{content}</InputFacet> : content}
      renderTokenRail={state => <InputFacet part="tag-rail" material="tinted" finish={state > 0 ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: 7, bottom: 1, width: "auto", height: 3 }} />} />;
}

export default GlassTagInput;
