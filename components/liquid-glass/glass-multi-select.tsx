"use client";

import { type ComponentPropsWithRef } from "react";
import { MultiSelectTrigger, MultiSelect } from "../motion/multi-select";
import { InputFacet } from "./lanes/inputs/facet";
import { MultiSelectContent as SourceListPanel } from "../motion/multi-select";

export * from "../motion/multi-select";
export { MultiSelect as GlassMultiSelect };
export type GlassMultiSelectTriggerProps = ComponentPropsWithRef<typeof MultiSelectTrigger>;

export function GlassMultiSelectTrigger(props: GlassMultiSelectTriggerProps) {
  return <MultiSelectTrigger {...props}
      renderDisclosure={(state, content) => <InputFacet part="disclosure-well" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>} />;
}

export function GlassMultiSelectContent({children, className, ...props}: ComponentPropsWithRef<typeof SourceListPanel>) {
  return <SourceListPanel {...props} className={["isolate", className].filter(Boolean).join(" ")}>
    <InputFacet part="list-pane" material="clear" style={{ position: "absolute", inset: 0, width: "auto", height: "auto", zIndex: -1, borderRadius: "inherit" }} />
    {children}
  </SourceListPanel>;
}

export default MultiSelect;
