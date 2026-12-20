"use client";

import { type ComponentPropsWithRef } from "react";
import { TimePicker } from "../motion/time-picker";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/time-picker";
export type GlassTimePickerProps = ComponentPropsWithRef<typeof TimePicker>;

export function GlassTimePicker(props: GlassTimePickerProps) {
  return <TimePicker {...props}
      renderClock={(state, content) => <InputFacet part="time-crown" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>}
      renderTimePane={state => <InputFacet part="time-pane" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassTimePicker;
