"use client";

import { type ComponentPropsWithRef } from "react";
import { DatePicker } from "../motion/date-picker";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/date-picker";
export type GlassDatePickerProps = ComponentPropsWithRef<typeof DatePicker>;

export function GlassDatePicker(props: GlassDatePickerProps) {
  return <DatePicker {...props}
      renderDateKey={(state, content) => <InputFacet part="date-key" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>}
      renderDatePane={state => <InputFacet part="calendar-pane" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassDatePicker;
