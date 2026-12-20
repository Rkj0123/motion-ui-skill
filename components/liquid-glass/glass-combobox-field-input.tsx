"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { ComboboxFieldInput } from "../inputs/combobox-field-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../inputs/combobox-field-input";
export type GlassComboboxFieldInputProps = ComponentPropsWithoutRef<typeof ComboboxFieldInput>;

export const GlassComboboxFieldInput = forwardRef<ComponentRef<typeof ComboboxFieldInput>, GlassComboboxFieldInputProps>(function GlassComboboxFieldInput(props, ref) {
  return <ComboboxFieldInput {...props} ref={ref}
      renderQueryEdge={state => <InputFacet part="combo-query-edge" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", insetInline: 9, bottom: 1, width: "auto", height: 3 }} />}
      renderMenuSurface={opened => <li role="presentation" aria-hidden="true"><InputFacet part="combo-results" material="clear" pulse={opened} style={{position:"absolute",inset:0,width:"auto",height:"auto",zIndex:-1,borderRadius:"inherit"}} /></li>} />;
});

export default GlassComboboxFieldInput;
