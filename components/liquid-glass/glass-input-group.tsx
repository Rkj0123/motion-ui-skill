"use client";

import { useState, type ComponentProps } from "react";
import { InputGroup } from "../motion/input-group";
import { InputFacet } from "./lanes/inputs/facet";
export * from "../motion/input-group";
export type GlassInputGroupProps = ComponentProps<typeof InputGroup>;

export function GlassInputGroup({children, className, onFocus, onBlur, ...props}: GlassInputGroupProps) {
  const [focused,setFocused] = useState(false);
  return <InputGroup {...props} className={["isolate",className].filter(Boolean).join(" ")}
    onFocus={e=>{setFocused(true);onFocus?.(e);}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);onBlur?.(e);}}>
    <InputFacet part="addon-body" finish={focused ? "active" : "neutral"} pulse={focused}
      style={{position:"absolute",inset:0,width:"auto",height:"auto",borderRadius:"inherit",zIndex:-1}} />
    {children}
  </InputGroup>;
}

export default GlassInputGroup;
