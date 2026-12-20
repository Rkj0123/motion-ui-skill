"use client";

import { useEffect, useRef } from "react";
import { GlassLayer } from "../../glass-layer";
import "./optic.css";

type Finish = "window" | "frame" | "key" | "marker" | "plate";

interface MediaOpticProps {
  finish: Finish;
  active?: boolean;
  pulse?: unknown;
  lens?: boolean;
}

/** A narrow optical bevel leaves the original image, label or waveform legible through its center. */
export function MediaOptic({ finish, active = false, pulse, lens = false }: MediaOpticProps) {
  const rim = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = rim.current;
    const surface = node?.parentElement;
    if (!surface || !node) return;
    const motion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let x = 35;
    let y = 12;
    function paint() {
      frame = 0;
      node!.style.setProperty("--media-glint-x", x + "%");
      node!.style.setProperty("--media-glint-y", y + "%");
    }
    function track(event: PointerEvent) {
      if (!motion.matches || event.pointerType === "touch") return;
      const rect = surface!.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      x = Math.min(100, Math.max(0, (event.clientX - rect.left) * 100 / rect.width));
      y = Math.min(100, Math.max(0, (event.clientY - rect.top) * 100 / rect.height));
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function reset() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      node!.style.removeProperty("--media-glint-x");
      node!.style.removeProperty("--media-glint-y");
    }
    surface.addEventListener("pointermove", track, { passive: true });
    surface.addEventListener("pointerleave", reset);
    surface.addEventListener("pointercancel", reset);
    return () => {
      reset();
      surface.removeEventListener("pointermove", track);
      surface.removeEventListener("pointerleave", reset);
      surface.removeEventListener("pointercancel", reset);
    };
  }, []);

  return (
    <span ref={rim} aria-hidden="true" data-media-optic={finish} data-active={active || undefined}>
      {lens && (
        <span data-glass-host="" data-media-lens="">
          <GlassLayer material="clear" tint={0.08} blur={0.8} pull={false} trigger="[data-media-surface]" pulse={pulse} />
        </span>
      )}
    </span>
  );
}
