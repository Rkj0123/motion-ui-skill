"use client";

import { type ComponentPropsWithRef } from "react";
import { DurationPicker } from "../craft/duration-picker";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../craft/duration-picker";
export type GlassDurationPickerProps = ComponentPropsWithRef<typeof DurationPicker>;

export function GlassDurationPicker(props: GlassDurationPickerProps) {
  return <DurationPicker {...props}
      renderEditKey={(state, content) => <InputFacet part="duration-key" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>} />;
}

export default GlassDurationPicker;
