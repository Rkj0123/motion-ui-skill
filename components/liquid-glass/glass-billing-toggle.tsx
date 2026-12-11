"use client";

import { type ComponentPropsWithRef } from "react";
import { BillingToggle } from "../motion/billing-toggle";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/billing-toggle";
export type GlassBillingToggleProps = ComponentPropsWithRef<typeof BillingToggle>;

export function GlassBillingToggle(props: GlassBillingToggleProps) {
  return <BillingToggle {...props}
      renderPeriodSurface={state => <InputFacet part="period-carriage" material="clear" finish={"neutral"} pulse={state} style={{ position:"absolute", inset: 0, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
}

export default GlassBillingToggle;
