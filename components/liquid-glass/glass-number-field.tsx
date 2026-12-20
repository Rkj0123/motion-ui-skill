"use client";

import { Minus, Plus } from "lucide-react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SPRING_SWAP } from "@/lib/ease";
import { useHaptic } from "@/lib/hooks/use-haptic";
import { cn } from "@/lib/utils";
import { GlassLayer } from "./glass-layer";

export interface GlassNumberFieldProps extends Omit<HTMLMotionProps<"div">, "onChange" | "defaultValue"> {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  prefix?: string;
  suffix?: string;
}

export function GlassNumberField({
  value, defaultValue = 0, min = -Infinity, max = Infinity, step = 1, onChange,
  prefix, suffix, className, onKeyDown, ...props
}: GlassNumberFieldProps) {
  const [internal, setInternal] = useState(defaultValue);
  const current = value ?? internal;
  const [direction, setDirection] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reduce = useReducedMotion();
  const haptic = useHaptic();

  function stop() {
    if (timer.current !== null) clearTimeout(timer.current);
    timer.current = null;
  }
  useEffect(() => {
    window.addEventListener("blur", stop);
    return () => { stop(); window.removeEventListener("blur", stop); };
  }, []);

  function adjust(sign: number) {
    const next = Math.max(min, Math.min(max, Number((current + sign * step).toPrecision(15))));
    if (next === current) return false;
    setDirection(sign);
    if (value === undefined) setInternal(next);
    onChange?.(next);
    haptic("selection");
    return true;
  }
  const latest = useRef(adjust);
  useEffect(() => { latest.current = adjust; });

  function hold(sign: number) {
    stop();
    adjust(sign);
    let delay = 240;
    function repeat() {
      if (!latest.current(sign)) return;
      delay = Math.max(55, delay * 0.8);
      timer.current = setTimeout(repeat, delay);
    }
    timer.current = setTimeout(repeat, delay);
  }

  function control(sign: number) {
    const increase = sign === 1;
    const Icon = increase ? Plus : Minus;
    return (
      <button type="button" data-glass-host="" aria-label={increase ? "Increase value" : "Decrease value"}
        disabled={increase ? current >= max : current <= min}
        className="relative grid size-10 shrink-0 touch-manipulation place-items-center rounded-full border border-white/25 bg-muted text-foreground shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-40"
        onPointerDown={event => { if (event.button === 0 && event.isPrimary !== false) hold(sign); }}
        onPointerUp={stop} onPointerLeave={stop} onPointerCancel={stop} onLostPointerCapture={stop}
        onClick={event => { if (event.detail === 0) adjust(sign); }}>
        <GlassLayer material="tinted" pull={false} swell={!reduce} />
        <Icon aria-hidden="true" className="relative size-4" />
      </button>
    );
  }
  return (
    <motion.div role="group" aria-label="Number stepper" tabIndex={0} {...props}
      className={cn("inline-flex max-w-full items-center gap-1 rounded-full bg-muted/70 p-1 text-foreground shadow-inner focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring", className)}
      onKeyDown={event => {
        onKeyDown?.(event);
        if (event.defaultPrevented || !["ArrowUp", "ArrowDown"].includes(event.key)) return;
        event.preventDefault();
        adjust(event.key === "ArrowUp" ? 1 : -1);
      }}>
      {control(-1)}
      <div data-glass-host="" className="relative flex min-h-10 min-w-16 items-center justify-center overflow-hidden rounded-full border border-white/25 bg-card px-2.5 text-sm font-semibold tabular-nums shadow-inner">
        <GlassLayer material="tinted" swell={false} pull={false} />
        <output aria-live="polite" className="relative inline-flex items-baseline gap-1">
          {prefix}
          <motion.span key={current} initial={reduce ? false : { y: direction * 7, opacity: 0.65 }}
            animate={{ y: 0, opacity: 1 }} transition={reduce ? { duration: 0 } : SPRING_SWAP}>{current}</motion.span>
          {suffix && <span className="text-xs font-normal">{suffix}</span>}
        </output>
      </div>
      {control(1)}
    </motion.div>
  );
}
export default GlassNumberField;
