"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { GlyphMatrixHandle, GlyphMatrixProps } from "@/components/craft/glyph-matrix";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import { cn } from "@/lib/utils";
import { GlassLayer, followGlass } from "./glass-layer";
import { bound, useVisibleScene } from "./lanes/backgrounds/scene";
import { makePhosphor } from "./lanes/backgrounds/phosphor";

export type GlassGlyphMatrixProps = GlyphMatrixProps;
export type GlassGlyphMatrixHandle = GlyphMatrixHandle;

export const GlassGlyphMatrix = forwardRef<GlyphMatrixHandle, GlassGlyphMatrixProps>(function GlassGlyphMatrix({
  fontSize = 16, color = "#00ff66", headColor = "#ffffff", backgroundColor = "#050505",
  charset = "ｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ0123456789ABCDEF:・XYZ", speed = 1, fadeRate = .06,
  interactive = true, paused = false, fullPage, opacity = 1, children, className, style, onPointerMove, onPointerLeave, onPointerCancel, ...props
}, ref) {
  const root = useRef<HTMLDivElement>(null), lens = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useMotionPreference(), visible = useVisibleScene(root);
  const [manualPause, setManualPause] = useState<boolean | null>(null);
  const draw = useRef<ReturnType<typeof makePhosphor> | null>(null);
  draw.current ??= makePhosphor();
  const pointer = useRef<{ col: number; row: number } | null>(null), reset = useRef<(() => void) | null>(null);
  const stopped = manualPause ?? paused;
  const size = bound(fontSize, 1, 200);
  useEffect(() => { setManualPause(null); }, [paused]);
  useEffect(() => {
    const surface = root.current, node = canvas.current, ctx = node?.getContext("2d");
    if (!visible || !surface || !node || !ctx) return;
    let frame = 0, w = 1, h = 1, last = 0;
    const params = { size, color, head: headColor, background: backgroundColor, charset, speed, decay: fadeRate };
    function paint(now: number, restart = false) {
      const dt = last && !stopped && !reduced ? Math.max(0, Math.min(.08, (now - last) / 1000)) : 0;
      draw.current!(ctx!, w, h, params, dt, pointer.current, restart);
      last = now;
    }
    function tick(now: number) { paint(now); frame = requestAnimationFrame(tick); }
    function resize() {
      const rect = surface!.getBoundingClientRect();
      w = Math.max(1, rect.width); h = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      node!.width = Math.round(w * dpr); node!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0); paint(performance.now());
    }
    const observer = new ResizeObserver(resize); observer.observe(surface); resize();
    reset.current = () => paint(performance.now(), true);
    if (!stopped && !reduced) frame = requestAnimationFrame(tick);
    return () => { reset.current = null; observer.disconnect(); cancelAnimationFrame(frame); };
  }, [visible, reduced, stopped, size, color, headColor, backgroundColor, charset, speed, fadeRate]);
  function resetReader() {
    pointer.current = null;
    if (!lens.current) return;
    lens.current.style.left = "46%";
    lens.current.removeAttribute("data-column");
    followGlass(lens.current);
  }
  useImperativeHandle(ref, () => ({
    reset() { reset.current?.(); resetReader(); },
    togglePause() { setManualPause(value => !(value ?? paused)); },
  }), [paused]);
  return <div {...props} ref={root} data-glyph-surface="" data-rain-paused={stopped}
    className={cn(fullPage ? "fixed inset-0" : "relative h-full min-h-[200px] w-full", "isolate overflow-hidden", className)}
    style={{ opacity, background: backgroundColor, ...style }}
    onPointerMove={event => {
      onPointerMove?.(event);
      const pane = lens.current;
      if (!pane || event.defaultPrevented || reduced || !interactive || event.pointerType === "touch") return;
      const box = event.currentTarget.getBoundingClientRect();
      const col = Math.floor(bound(event.clientX - box.left, 0, Math.max(0, box.width - 1)) / size);
      pointer.current = { col, row: Math.floor((event.clientY - box.top) / size) };
      if (pane.dataset.column === String(col)) return;
      pane.dataset.column = String(col);
      pane.style.left = `${bound(col * size + size / 2, pane.offsetWidth / 2, box.width - pane.offsetWidth / 2)}px`;
      followGlass(pane);
    }} onPointerLeave={event => { onPointerLeave?.(event); resetReader(); }} onPointerCancel={event => { onPointerCancel?.(event); resetReader(); }}>
    <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
    <div aria-hidden="true" ref={lens} data-glass-host="" data-glyph-reader=""
      className="pointer-events-none absolute inset-y-[12%] z-0 -translate-x-1/2 rounded-full border border-white/35 bg-white/[.06] shadow-[inset_2px_0_5px_#ffffff38] backdrop-blur-[.5px]"
      style={{ left: "46%", width: `min(32%, ${size * 3.25}px)` }}>
      <GlassLayer backdrop="[data-glyph-surface]" except="[data-glyph-foreground]" live={!stopped && !reduced} swell={false} pull={false} tint={.025}
        optics={{ bendMode: "bezel", bendDepth: .82, refraction: 2, zoom: 1.28, dispersion: .12, rimShine: .74, clearBlur: 0, shadow: .2, tintColor: color }} />
    </div>
    {children && <div data-glyph-foreground="" className="relative z-10 flex h-full min-h-[inherit] items-center justify-center">{children}</div>}
  </div>;
});
