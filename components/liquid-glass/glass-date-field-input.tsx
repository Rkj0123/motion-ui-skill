"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { DateFieldInput } from "../inputs/date-field-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/date-field-input";
export type GlassDateFieldInputProps = ComponentPropsWithoutRef<typeof DateFieldInput>;

export const GlassDateFieldInput = forwardRef<ComponentRef<typeof DateFieldInput>, GlassDateFieldInputProps>(function GlassDateFieldInput(props, ref) {
  return <DateFieldInput {...props} ref={ref}
      renderDateKey={(state, content) => <InputFacet part="calendar-key" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>}
      renderCalendarPane={state => <InputFacet part="date-dialog" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
});

export default GlassDateFieldInput;
