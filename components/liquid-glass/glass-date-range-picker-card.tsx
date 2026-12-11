"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { DateRangePickerCard } from "../calendar/date-range-picker-card";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../calendar/date-range-picker-card";
export type GlassDateRangePickerCardProps = ComponentPropsWithoutRef<typeof DateRangePickerCard>;

export const GlassDateRangePickerCard = forwardRef<ComponentRef<typeof DateRangePickerCard>, GlassDateRangePickerCardProps>(function GlassDateRangePickerCard(props, ref) {
  return <DateRangePickerCard {...props} ref={ref}
      renderRangeDay={(state, content) => state === "start" || state === "end" ? <InputFacet part="date-endcap" material="tinted" finish={state === "end" ? "good" : "active"} pulse={state} style={{ minWidth: 24, width: "auto", height: 25, paddingInline: 5, borderRadius: 6 }}>{content}</InputFacet> : content}
      renderMonthBand={state => <InputFacet part="month-band" material="clear" finish={"neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius: 12 }} />} />;
});

export default GlassDateRangePickerCard;
