"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { MentionInput } from "../motion/mention-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/mention-input";
export type GlassMentionInputProps = ComponentPropsWithoutRef<typeof MentionInput>;

export const GlassMentionInput = forwardRef<ComponentRef<typeof MentionInput>, GlassMentionInputProps>(function GlassMentionInput(props, ref) {
  return <MentionInput {...props} ref={ref}
      renderComposerWell={state => <InputFacet part="mention-well" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />}
      renderMentionPane={state => <InputFacet part="mention-popup" material="tinted" finish={state ? "active" : "neutral"} pulse={state} style={{ position:"absolute", inset: 0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit" }} />} />;
});

export default GlassMentionInput;
