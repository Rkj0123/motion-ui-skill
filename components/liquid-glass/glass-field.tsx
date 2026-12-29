"use client";

import { useState, type ComponentProps } from "react";
import { Field } from "../craft/field";
import { InputFacet } from "./lanes/inputs/facet";
export * from "../craft/field";
export type GlassFieldProps = ComponentProps<typeof Field>;

export function GlassField({children, className, onFocus, onBlur, ...props}: GlassFieldProps) {
  const [focused,setFocused] = useState(false);
  const invalid = props["aria-invalid"] === true || props["aria-invalid"] === "true";
  return <Field {...props} className={["relative isolate",className].filter(Boolean).join(" ")}
    onFocus={e=>{setFocused(true);onFocus?.(e);}}
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocused(false);onBlur?.(e);}}>
    <InputFacet part="field-line" finish={invalid ? "invalid" : focused ? "active" : "neutral"} pulse={invalid || focused}
      style={{position:"absolute",bottom:-3,insetInline:0,width:"auto",height:3,borderRadius:3}} />
    {children}
  </Field>;
}

export default GlassField;
