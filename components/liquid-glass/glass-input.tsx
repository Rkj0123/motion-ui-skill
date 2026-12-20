"use client";

import { forwardRef } from "react";
import { Input, type InputProps } from "../motion/input";
import { cn } from "@/lib/utils";
import { InputFacet } from "./lanes/inputs/facet";

export type GlassInputProps = InputProps;

export const GlassInput = forwardRef<HTMLInputElement, GlassInputProps>(function GlassInput(
  { leftIcon, classNames, ...props }, ref,
) {
  return <Input {...props} ref={ref} classNames={{...classNames, field:cn("isolate",classNames?.field)}}
    renderFieldSurface={finish=><InputFacet part="validation-well" finish={finish} pulse={finish}
      style={{position:"absolute", inset:0, zIndex:-1, width:"auto", height:"auto", borderRadius:"inherit"}} />}
    leftIcon={<span aria-hidden="true" data-field-jewel="" style={{
      display:"inline-grid", placeItems:"center", width:leftIcon ? 22 : 12, height:leftIcon ? 22 : 12,
      borderRadius:20, background:"linear-gradient(145deg,#ffffff85,transparent 50%,#355b7830)",
      boxShadow:"inset 0 1px 1px #ffffff99, inset 0 -1px 1px #243f5a55",
    }}>{leftIcon}</span>} />;
});

export default GlassInput;
