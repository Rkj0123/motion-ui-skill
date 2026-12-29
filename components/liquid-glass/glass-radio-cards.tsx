"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { RadioCards } from "../motion/radio-cards";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/radio-cards";
export type GlassRadioCardsProps = ComponentPropsWithoutRef<typeof RadioCards>;

export const GlassRadioCards = forwardRef<ComponentRef<typeof RadioCards>, GlassRadioCardsProps>(function GlassRadioCards(props, ref) {
  return <RadioCards {...props} ref={ref}
      renderCardMark={state => state ? <InputFacet part="card-mark" material="tinted" finish={state ? "good" : "neutral"} pulse={state} style={{ width: "100%", height: "100%", borderRadius:"inherit" }} /> : null} />;
});

export default GlassRadioCards;
