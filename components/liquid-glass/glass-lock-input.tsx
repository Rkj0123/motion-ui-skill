"use client";

import { forwardRef, type ComponentRef, type ComponentPropsWithoutRef } from "react";
import { LockInput } from "../craft/lock-input";
import { InputFacet } from "./lanes/inputs/facet";

export * from "../craft/lock-input";
export type GlassLockInputProps = ComponentPropsWithoutRef<typeof LockInput>;

export const GlassLockInput = forwardRef<ComponentRef<typeof LockInput>, GlassLockInputProps>(function GlassLockInput(props, ref) {
  return <LockInput {...props} ref={ref}
      leftIcon={<InputFacet part="lock-cylinder" finish={props.error ? "invalid" : "neutral"} pulse={Boolean(props.error)} style={{width:21,height:21}}>{props.leftIcon}</InputFacet>} />;
});

export default GlassLockInput;
