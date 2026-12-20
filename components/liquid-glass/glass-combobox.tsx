"use client";

import { type ComponentPropsWithRef } from "react";
import { ComboboxTrigger, Combobox } from "../motion/combobox";
import { InputFacet } from "./lanes/inputs/facet";
import { ComboboxContent as SourceListPanel } from "../motion/combobox";

export * from "../motion/combobox";
export { Combobox as GlassCombobox };
export type GlassComboboxTriggerProps = ComponentPropsWithRef<typeof ComboboxTrigger>;

export function GlassComboboxTrigger(props: GlassComboboxTriggerProps) {
  return <ComboboxTrigger {...props}
      renderDisclosure={(state, content) => <InputFacet part="disclosure-well" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>} />;
}

export function GlassComboboxContent({children, className, ...props}: ComponentPropsWithRef<typeof SourceListPanel>) {
  return <SourceListPanel {...props} className={["isolate", className].filter(Boolean).join(" ")}>
    <InputFacet part="list-pane" material="clear" style={{ position: "absolute", inset: 0, width: "auto", height: "auto", zIndex: -1, borderRadius: "inherit" }} />
    {children}
  </SourceListPanel>;
}

export default Combobox;
