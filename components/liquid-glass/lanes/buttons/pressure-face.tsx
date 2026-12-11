"use client";

import { useEffect, useRef, useState } from "react";
import { GlassLayer, type GlassLayerProps, type GlassOptics } from "../../glass-layer";

/** The source owns its gesture and geometry. Only its optical face responds here. */
export function PressureFace({ resting, depressed, trigger, swell = false, ...props }:
  Omit<GlassLayerProps, "optics"> & { resting: GlassOptics; depressed?: GlassOptics }) {
  const marker = useRef<HTMLSpanElement>(null);
  const [down, setDown] = useState(false);
  const pressureEnabled = Boolean(depressed);
  useEffect(() => {
    if (!pressureEnabled) return;
    const host = marker.current?.parentElement;
    const target = trigger ? host?.closest<HTMLElement>(trigger) : host;
    if (!target) return;

    let active: number | "keyboard" | null = null;
    const stopWatching = () => {
      window.removeEventListener("pointerup", endPointer, true);
      window.removeEventListener("pointercancel", endPointer, true);
      window.removeEventListener("keyup", endKey, true);
      window.removeEventListener("blur", release);
    };
    function release() {
      if (active === null) return;
      active = null;
      stopWatching();
      setDown(false);
    }
    function endPointer(e: PointerEvent) { if (active === e.pointerId) release(); }
    function endKey(e: KeyboardEvent) {
      if (active === "keyboard" && (e.key === " " || e.key === "Enter")) release();
    }
    function press(source: number | "keyboard") {
      if (active !== null || target?.matches(":disabled,[aria-disabled=true]")) return;
      active = source;
      setDown(true);
      // A press may finish outside the control. Idle controls need no window listeners.
      window.addEventListener("pointerup", endPointer, true);
      window.addEventListener("pointercancel", endPointer, true);
      window.addEventListener("keyup", endKey, true);
      window.addEventListener("blur", release);
    }
    const startPointer = (e: PointerEvent) => { if (e.button === 0 && e.isPrimary !== false) press(e.pointerId); };
    const startKey = (e: KeyboardEvent) => { if (!e.repeat && !e.isComposing && (e.key === " " || e.key === "Enter")) press("keyboard"); };
    target.addEventListener("pointerdown", startPointer);
    target.addEventListener("keydown", startKey);
    target.addEventListener("blur", release);
    target.addEventListener("lostpointercapture", endPointer);
    return () => {
      stopWatching();
      target.removeEventListener("pointerdown", startPointer);
      target.removeEventListener("keydown", startKey);
      target.removeEventListener("blur", release);
      target.removeEventListener("lostpointercapture", endPointer);
    };
  }, [pressureEnabled, trigger]);
  return <><GlassLayer {...props} trigger={trigger} swell={swell} pull={false}
    optics={down && depressed ? { ...resting, ...depressed } : resting} />
    {pressureEnabled && <span ref={marker} hidden aria-hidden />}</>;
}
