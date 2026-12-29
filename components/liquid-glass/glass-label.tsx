"use client";

import { useState, type ComponentProps } from "react";
import { Label } from "../motion/label";
import { InputFacet } from "./lanes/inputs/facet";
import { withMark } from "./lanes/inputs/slotted-mark";
export type GlassLabelProps = ComponentProps<typeof Label>;

export function GlassLabel({children, asChild, onPointerDown, onPointerUp, onPointerCancel, onPointerLeave, ...props}: GlassLabelProps) {
  const [held, setHeld] = useState(false);
  const mark = <InputFacet part="label-tab" finish={held ? "active" : "neutral"} pulse={held}
    style={{width:held ? 16 : 11,height:5,borderRadius:5}} />;
  return <Label {...props} asChild={asChild}
    onPointerDown={e=>{if(e.isPrimary !== false && e.button === 0)setHeld(true);onPointerDown?.(e);}}
    onPointerUp={e=>{setHeld(false);onPointerUp?.(e);}}
    onPointerCancel={e=>{setHeld(false);onPointerCancel?.(e);}}
    onPointerLeave={e=>{setHeld(false);onPointerLeave?.(e);}}>
    {withMark(children,mark,asChild)}
  </Label>;
}

export default GlassLabel;
