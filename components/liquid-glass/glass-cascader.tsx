"use client";

import { type ComponentPropsWithRef } from "react";
import { Cascader } from "../motion/cascader";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/cascader";
export type GlassCascaderProps = ComponentPropsWithRef<typeof Cascader>;

export function GlassCascader(props: GlassCascaderProps) {
  return <Cascader {...props}
      renderBranchMark={(state, content) => state ? <InputFacet part="branch-seal" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: "auto", minWidth: 23, height: 23, paddingInline: 5 }}>{content}</InputFacet> : content}
      renderBranchSurface={state => <InputFacet part="branch-panel" material="tinted" finish={state > 0 ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassCascader;
