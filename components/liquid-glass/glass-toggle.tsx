"use client";

import { useState, type ComponentProps } from "react";
import { Toggle } from "../craft/toggle";
import { InputFacet } from "./lanes/inputs/facet";
import { withMark } from "./lanes/inputs/slotted-mark";
export {toggleVariants} from "../craft/toggle";
export type GlassToggleProps = ComponentProps<typeof Toggle>;

export function GlassToggle({children, asChild, pressed, defaultPressed, onPressedChange, ...props}: GlassToggleProps) {
  const [internal,setInternal] = useState(defaultPressed ?? false);
  const on = pressed ?? internal;
  const mark = <InputFacet part="toggle-detent" finish={on ? "active" : "neutral"} pulse={on}
    style={{width:9,height:9,borderRadius:"50%"}} />;
  return <Toggle {...props} asChild={asChild} pressed={pressed} defaultPressed={defaultPressed}
    onPressedChange={next=>{if(pressed===undefined)setInternal(next);onPressedChange?.(next);}}>
    {withMark(children,mark,asChild)}
  </Toggle>;
}

export default GlassToggle;
