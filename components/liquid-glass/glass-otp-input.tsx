"use client";

import { motion, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { OTPInputFrame, type OTPInputProps, type OTPStatus } from "../motion/otp-input";
import { SPRING_LAYOUT } from "@/lib/ease";
import { cn } from "@/lib/utils";
import { followGlass, GlassLayer } from "./glass-layer";

export type GlassOTPInputProps = OTPInputProps;
export type GlassOTPStatus = OTPStatus;

function CodeLens({ active, length, focused, status }: {
  active: number; length: number; focused: boolean; status: OTPStatus;
}) {
  const reduce = useReducedMotion();
  const carrier = useRef<HTMLSpanElement>(null);
  return (
    <>
    <span data-glass-host="" aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl border border-white/25 bg-muted shadow-inner">
      <GlassLayer material="tinted" swell={false} pull={false} />
    </span>
    <motion.span ref={carrier} aria-hidden="true" data-code-lens=""
      className="pointer-events-none absolute inset-y-0 left-0 p-0.5"
      style={{ width: `${100 / length}%` }}
      initial={false}
      animate={{ x: `${active * 100}%`, opacity: focused || status !== "idle" ? 1 : 0 }}
      onAnimationStart={() => { if (carrier.current) followGlass(carrier.current); }}
      transition={reduce ? { duration: 0 } : SPRING_LAYOUT}>
      <span data-glass-host="" className={cn(
        "relative block size-full rounded-xl border border-white/45 shadow-inner",
        status === "success" ? "bg-emerald-500/40" : status === "error" ? "bg-rose-500/40" : "bg-sky-400/35",
      )}>
        <GlassLayer material="tinted" swell={false} pull={false} />
      </span>
    </motion.span>
    </>
  );
}

export function GlassOTPInput({ className, ...props }: GlassOTPInputProps) {
  return (
    <OTPInputFrame {...props}
      className={cn(
        "[&_fieldset]:isolate [&_fieldset]:rounded-2xl [&_fieldset]:bg-muted [&_fieldset]:shadow-inner",
        "[&_fieldset>div]:gap-0 [&_[data-active]]:rounded-xl [&_[data-active]]:border-x [&_[data-active]]:border-y-0 [&_[data-active]]:border-foreground/10 [&_[data-active]]:bg-transparent [&_[data-active]]:text-foreground",
        "[&_fieldset>span:last-child:not([data-code-lens])]:right-1 [&_fieldset>span:last-child:not([data-code-lens])]:top-1",
        className,
      )}
      renderFocusLens={(active, length, focused, status) => (
        <CodeLens active={active} length={length} focused={focused} status={status} />
      )}
    />
  );
}

export default GlassOTPInput;
