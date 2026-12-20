"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { MoneyInput } from "../motion/money-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/money-input";
export type GlassMoneyInputProps = ComponentPropsWithoutRef<typeof MoneyInput>;

export const GlassMoneyInput = forwardRef<ComponentRef<typeof MoneyInput>, GlassMoneyInputProps>(function GlassMoneyInput(props, ref) {
  return <MoneyInput {...props} ref={ref}
      renderAmountWell={state => <InputFacet part="amount-bed" material="tinted" finish={state === "invalid" ? "invalid" : state === "active" ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />}
      renderCurrencyPane={state => <InputFacet part="currency-menu" material="clear" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
});

export default GlassMoneyInput;
