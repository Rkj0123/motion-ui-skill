"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { InputGroupField } from "../inputs/input-group-field";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/input-group-field";
export type GlassInputGroupFieldProps = ComponentPropsWithoutRef<typeof InputGroupField>;

export const GlassInputGroupField = forwardRef<ComponentRef<typeof InputGroupField>, GlassInputGroupFieldProps>(function GlassInputGroupField(props, ref) {
  return <InputGroupField {...props} ref={ref}
      renderAffix={(state, content) => <InputFacet part="url-affix" material="tinted" finish={state ? "invalid" : "neutral"} pulse={state} style={{ width: "auto", height: "auto", minWidth: 16, minHeight: 17, paddingInline: 3, borderRadius: 5 }}>{content}</InputFacet>} />;
});

export default GlassInputGroupField;
