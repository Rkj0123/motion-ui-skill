"use client";

import { useEffect, useRef } from "react";
import type { SpeedWarpProps } from "@/components/craft/speed-warp";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import { cn } from "@/lib/utils";
import { bound, useVisibleScene } from "./lanes/backgrounds/scene";

export type GlassSpeedWarpProps = SpeedWarpProps;
type Star = { x: number; y: number; z: number };
const star = (): Star => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: .02 + Math.random() * .98 });

export function GlassSpeedWarp({ speed = 25, starCount = 600, paused = false, children, className }: GlassSpeedWarpProps) {
  const stage = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const stars = useRef<Star[]>([]);
  const visible = useVisibleScene(stage);
  const reduced = useMotionPreference();
  useEffect(() => {
    const node = canvas.current, parent = stage.current;
    const ctx = node?.getContext("2d");
    if (!node || !parent || !ctx || !visible) return;
    const count = bound(Math.floor(starCount), 0, 4000);
    while (stars.current.length < count) stars.current.push(star());
    stars.current.length = count;
    let w = 1, h = 1, frame = 0, before = 0;
    const power = bound(Math.abs(speed) / 100, 0, .8) + .18;
    function paint(now: number, stationary = false) {
      frame = 0;
      const step = stationary || paused || reduced ? 0 : Math.min(2, Math.max(0, (now - (before || now - 16.7)) / 16.67));
      before = now;
      const ctx2 = ctx!;
      const r = Math.min(w, h) * .34;
      const focal = Math.min(250, Math.min(w, h) * .83);
      const lens = (x: number, y: number) => {
        const rr = (x * x + y * y) / (r * r);
        return rr < 1 ? 1 + power * (1 - rr) ** 2 : 1;
      };
      ctx2.clearRect(0, 0, w, h);
      for (const s of stars.current) {
        const previous = s.z;
        s.z -= speed / Math.max(120, w) * step;
        if (s.z <= .015 || s.z > 1.2) { Object.assign(s, star()); s.z = speed >= 0 ? 1 : .045; continue; }
        const x = s.x * focal / s.z, y = s.y * focal / s.z;
        if (Math.abs(x) > w / 2 + 6 || Math.abs(y) > h / 2 + 6) continue;
        const px = s.x * focal / previous, py = s.y * focal / previous;
        const a = lens(x, y), b = lens(px, py);
        const alpha = bound(1 - s.z, .25, 1);
        ctx2.strokeStyle = `rgba(238,247,255,${alpha})`;
        ctx2.lineWidth = .55 + alpha * 1.35;
        ctx2.beginPath(); ctx2.moveTo(w / 2 + px * b, h / 2 + py * b);
        ctx2.lineTo(w / 2 + x * a + (step ? 0 : .55), h / 2 + y * a); ctx2.stroke();
        if (a > 1.01) {
          ctx2.strokeStyle = `rgba(103,202,255,${alpha * .55})`; ctx2.lineWidth *= .7;
          ctx2.beginPath(); ctx2.moveTo(w / 2 + px * (b + .021), h / 2 + py * (b + .021));
          ctx2.lineTo(w / 2 + x * (a + .021) + .5, h / 2 + y * (a + .021)); ctx2.stroke();
        }
      }
      const rim = ctx2.createLinearGradient(w / 2 - r, h / 2 - r, w / 2 + r, h / 2 + r);
      rim.addColorStop(0, "rgba(208,241,255,.82)"); rim.addColorStop(.45, "rgba(137,178,206,.1)"); rim.addColorStop(1, "rgba(130,188,218,.56)");
      ctx2.strokeStyle = rim; ctx2.lineWidth = 1.4; ctx2.beginPath(); ctx2.arc(w / 2, h / 2, r, 0, Math.PI * 2); ctx2.stroke();
      if (!paused && !reduced && speed !== 0) frame = requestAnimationFrame(paint);
    }
    function resize() {
      const rect = parent!.getBoundingClientRect();
      w = Math.max(1, rect.width); h = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      node!.width = Math.round(w * dpr); node!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0); ctx!.lineCap = "round";
      cancelAnimationFrame(frame); paint(performance.now(), true);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(parent); resize();
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [speed, starCount, paused, visible, reduced]);
  return <div ref={stage} data-warp-lens="" data-warp-speed={speed} className={cn("relative isolate h-full w-full overflow-hidden", className)}>
    <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
    {children && <div className="relative z-10 h-full w-full">{children}</div>}
  </div>;
}
