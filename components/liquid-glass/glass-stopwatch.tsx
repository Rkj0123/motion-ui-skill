"use client";

import { forwardRef, useEffect, useRef, useState, type CSSProperties } from "react";
import { Pause, Play, RotateCcw, Square } from "lucide-react";
import type { StopwatchWidgetProps } from "@/components/widgets/stopwatch-widget";
import { cn } from "@/lib/cn";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import { GlassLayer } from "./glass-layer";

export type GlassStopwatchProps = StopwatchWidgetProps;
const digits = (n: number) => String(n).padStart(2, "0");

export const GlassStopwatch = forwardRef<HTMLDivElement, GlassStopwatchProps>(function GlassStopwatch({ className, ...props }, ref) {
  const [elapsed, setElapsed] = useState(0), [running, setRunning] = useState(false);
  const base = useRef(0), since = useRef(0);
  const reduced = useMotionPreference();
  useEffect(() => {
    if (!running) return;
    let frame = 0;
    const tick = () => { setElapsed(base.current + performance.now() - since.current); frame = requestAnimationFrame(tick); };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);
  function toggle() {
    if (running) { base.current += performance.now() - since.current; setElapsed(base.current); }
    else since.current = performance.now();
    setRunning(value => !value);
  }
  function clear() { base.current = 0; setElapsed(0); setRunning(false); }
  const ms = Math.floor(elapsed), pigment = running ? "#a34e14" : "#19674e";
  return <div {...props} ref={ref} data-slot="minimal-stopwatch-widget" data-chrono-state={running ? "running" : ms ? "paused" : "ready"}
    className={cn("relative flex h-48 w-48 max-w-full flex-col items-center justify-between rounded-3xl border border-border bg-card p-4 text-card-foreground shadow-sm", className)}>
    <div aria-hidden="true" className="relative h-1.5 w-4/5 overflow-hidden rounded-full bg-muted">
      <div data-chrono-travel="" className="h-full origin-left rounded-full" style={{ background: "linear-gradient(90deg,#4385a5,#74d5c8 73%,#effffb)", transform: `scaleX(${reduced ? (running ? 1 : 0) : (ms % 60000)/60000})` }}/>
    </div>
    <div role="timer" aria-live="off" className="flex items-baseline font-mono tabular-nums"><span className="text-3xl">{digits(Math.floor(ms/60000))}:{digits(Math.floor(ms/1000)%60)}</span><span className="text-sm text-muted-foreground">.{digits(Math.floor(ms/10)%100)}</span></div>
    <div className="relative flex items-center gap-2">
      <button type="button" aria-label="Reset stopwatch" disabled={running || !ms} onClick={clear} className="grid size-8 place-items-center rounded-full border border-border disabled:opacity-35"><RotateCcw size={13}/></button>
      <button type="button" aria-label={running ? "Pause stopwatch" : "Start stopwatch"} onClick={toggle} data-glass-host="" data-chrono-crown=""
        className="relative isolate grid size-10 place-items-center rounded-full border border-white/40 text-white shadow-[inset_0_2px_3px_#ffffff76]"
        style={{ background: pigment, "--glass-tint": pigment } as CSSProperties}>
        <GlassLayer material="tinted" tint={.82} pull={false} pulse={running} swell={!reduced} optics={{ rim: running ? 1.35 : .8, bevel: running ? 1.3 : .85, light: 1.1, shadow: .28 }}/>
        {running ? <Pause size={15} fill="currentColor"/> : <Play size={15} fill="currentColor"/>}
      </button>
      <button type="button" aria-label="Stop stopwatch" disabled={!running} onClick={clear} className="grid size-8 place-items-center rounded-full border border-border disabled:opacity-35"><Square size={11} fill="currentColor"/></button>
    </div>
  </div>;
});
