"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { SelectFieldInput } from "../inputs/select-field-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/select-field-input";
export type GlassSelectFieldInputProps = ComponentPropsWithoutRef<typeof SelectFieldInput>;

export const GlassSelectFieldInput = forwardRef<ComponentRef<typeof SelectFieldInput>, GlassSelectFieldInputProps>(function GlassSelectFieldInput(props, ref) {
  return <SelectFieldInput {...props} ref={ref}
      renderChevron={(state, content) => <InputFacet part="select-key" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ width: 23, height: 23 }}>{content}</InputFacet>}
      renderListSurface={opened => <li aria-hidden="true" role="presentation" style={{listStyle:"none", pointerEvents:"none"}}><InputFacet part="option-pane" material="clear" pulse={opened} style={{position:"absolute",inset:0,width:"auto",height:"auto",borderRadius:"inherit",zIndex:-1}} /></li>} />;
});

export default GlassSelectFieldInput;
