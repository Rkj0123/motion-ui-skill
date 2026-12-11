"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { Textarea } from "../motion/textarea";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../motion/textarea";
export type GlassTextareaProps = ComponentPropsWithoutRef<typeof Textarea>;

export const GlassTextarea = forwardRef<ComponentRef<typeof Textarea>, GlassTextareaProps>(function GlassTextarea(props, ref) {
  return <Textarea {...props} ref={ref}
      renderLabelMark={on => <InputFacet part="validation-line" finish={on ? "invalid" : "neutral"} pulse={on} style={{ width: on ? 27 : 16, height: 5, marginInlineStart: 7 }} />} />;
});

export default GlassTextarea;
