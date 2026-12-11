"use client";

import { forwardRef, useEffect, useRef, useState, type PointerEvent } from "react";
import { LiquidMetal as MetalShader } from "@paper-design/shaders-react";
import type { LiquidMetalProps, LiquidMetalButtonProps } from "@/components/craft/liquid-metal";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import { bound, supportsShader, useVisibleScene } from "./lanes/backgrounds/scene";

export type GlassLiquidMetalProps = LiquidMetalProps;
export type GlassLiquidMetalButtonProps = LiquidMetalButtonProps;

export function GlassLiquidMetal({ colorBack = "#aaaaac", colorTint = "#ffffff", speed = 0.5, repetition = 4, distortion = .1, scale = 1, className, style }: GlassLiquidMetalProps) {
  const scene = useRef<HTMLDivElement>(null);
  const visible = useVisibleScene(scene);
  const reduced = useMotionPreference();
  const last = useRef<{ x: number; y: number; t: number } | null>(null);
  const [shear, setShear] = useState(0);
  const frame = useRef(0);
  const queued = useRef(0);
  const idle = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  function stop() {
    clearTimeout(idle.current);
    cancelAnimationFrame(frame.current);
    frame.current = 0; queued.current = 0; last.current = null; setShear(0);
  }
  useEffect(() => {
    if (!visible || reduced) stop();
    return () => { clearTimeout(idle.current); cancelAnimationFrame(frame.current); };
  }, [reduced, visible]);
  function move(e: PointerEvent<HTMLDivElement>) {
    if (!visible || reduced || e.pointerType === "touch") return;
    const prior = last.current;
    last.current = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    if (!prior) return;
    const dx = e.clientX - prior.x, dy = e.clientY - prior.y;
    const v = (dx - dy * .5) / Math.max(8, e.timeStamp - prior.t);
    queued.current = Math.round(bound(v / 2.2, -1, 1) * 20) / 20;
    if (!frame.current) frame.current = requestAnimationFrame(() => { frame.current = 0; setShear(queued.current); });
    clearTimeout(idle.current);
    idle.current = setTimeout(stop, 170);
  }
  const bend = bound(distortion + Math.abs(shear) * .36, 0, 1);
  const angle = 45 + shear * 16;
  return <div ref={scene} data-metal-shear={shear} className={cn("absolute inset-0 isolate overflow-hidden", className)} style={{ ...style }}
    onPointerMove={move} onPointerLeave={stop} onPointerCancel={stop}>
    <div aria-hidden="true" className="absolute inset-0" style={{ background: `repeating-linear-gradient(${angle}deg,${colorBack} 0%,${colorTint} 9%,#536470 13%,${colorBack} 20%)` }} />
    {visible && supportsShader() && <MetalShader colorBack={colorBack} colorTint={colorTint} speed={reduced ? 0 : speed} repetition={repetition}
      distortion={bend} softness={.08 + Math.abs(shear) * .13} shiftRed={.22 + shear * .32} shiftBlue={-.22 - shear * .32}
      angle={angle} shape="none" scale={scale} fit="cover" maxPixelCount={500_000} style={{ width: "100%", height: "100%" }} />}
  </div>;
}

export const GlassLiquidMetalButton = forwardRef<HTMLButtonElement | HTMLAnchorElement, GlassLiquidMetalButtonProps>(function GlassLiquidMetalButton({
  children, icon, borderWidth = 4, metalConfig, size = "md", className, disabled, href, ...rest
}, ref) {
  const root = cn("relative isolate inline-flex overflow-hidden rounded-full align-middle focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 aria-disabled:opacity-50", className);
  const inner = cn("pointer-events-none relative z-10 inline-flex items-center gap-2 rounded-full bg-background text-foreground",
    { xs: "px-2 py-1 text-xs", sm: "px-3 py-1.5 text-sm", md: "px-4 py-2", lg: "px-5 py-3 text-lg" }[size]);
  const face = <><GlassLiquidMetal {...metalConfig}/><span className={inner}>{icon && <span aria-hidden="true">{icon}</span>}{children}</span></>;
  if (href !== undefined) {
    const props = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return <a {...props} className={root} ref={ref as React.Ref<HTMLAnchorElement>} style={{ padding: borderWidth, ...props.style }}
      href={disabled ? undefined : href} aria-disabled={disabled || undefined} tabIndex={disabled ? -1 : props.tabIndex}
      onClick={event => { if (disabled) { event.preventDefault(); return; } props.onClick?.(event); }}>{face}</a>;
  }
  const props = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return <button type="button" {...props} className={root} ref={ref as React.Ref<HTMLButtonElement>}
    disabled={disabled} style={{ padding: borderWidth, ...props.style }}>{face}</button>;
});
