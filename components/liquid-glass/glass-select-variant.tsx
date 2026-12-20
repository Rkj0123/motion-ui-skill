"use client";

import { type ComponentPropsWithRef } from "react";
import { SelectTrigger, Select } from "../motion/select";
import { InputFacet } from "./lanes/inputs/facet";
import { SelectContent as SourceListPanel } from "../motion/select";

export * from "../motion/select";
export { Select as GlassSelectVariant };
export type GlassSelectVariantTriggerProps = ComponentPropsWithRef<typeof SelectTrigger>;

export function GlassSelectVariantTrigger(props: GlassSelectVariantTriggerProps) {
  return <SelectTrigger {...props}
      renderDisclosure={(state, content) => <InputFacet part="disclosure-well" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>} />;
}

export function GlassSelectVariantContent({children, className, ...props}: ComponentPropsWithRef<typeof SourceListPanel>) {
  return <SourceListPanel {...props} className={["isolate", className].filter(Boolean).join(" ")}>
    <InputFacet part="list-pane" material="clear" style={{ position: "absolute", inset: 0, width: "auto", height: "auto", zIndex: -1, borderRadius: "inherit" }} />
    {children}
  </SourceListPanel>;
}

export default Select;
