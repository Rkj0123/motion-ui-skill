"use client";

import { type ComponentPropsWithRef } from "react";
import { DateRangePicker } from "../motion/date-range-picker";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/date-range-picker";
export type GlassDateRangePickerProps = ComponentPropsWithRef<typeof DateRangePicker>;

export function GlassDateRangePicker(props: GlassDateRangePickerProps) {
  return <DateRangePicker {...props}
      renderCalendarKey={(state, content) => <InputFacet part="range-calendar-key" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>}
      renderEndpoint={(state, content) => state ? <InputFacet part="range-end" material="tinted" finish={state ? "good" : "neutral"} pulse={state} style={{ width: "auto", height: "auto", minWidth: 16, minHeight: 17, paddingInline: 3, borderRadius: 5 }}>{content}</InputFacet> : content} />;
}

export default GlassDateRangePicker;
