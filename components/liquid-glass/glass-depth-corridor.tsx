"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { DepthCorridorProps } from "@/components/craft/depth-corridor";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import { followGlass, GlassLayer } from "./glass-layer";
import { bound } from "./lanes/backgrounds/scene";

export type GlassDepthCorridorProps = DepthCorridorProps;
export type { DepthLayer as GlassDepthLayer } from "@/components/craft/depth-corridor";

export function GlassDepthCorridor({ layers, activeLayerIndex, onLayerChange, perspectiveDepth = 1000, enableParallax = true, className }: GlassDepthCorridorProps) {
  const [index, setIndex] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const reduced = useMotionPreference();
  const last = Math.max(0, layers.length - 1);
  const active = bound(activeLayerIndex ?? index, 0, last);
  function select(next: number) {
    const value = bound(next, 0, last);
    if (value === active) return;
    if (activeLayerIndex === undefined) setIndex(value);
    onLayerChange?.(value);
  }
  function lean(x = 0, y = 0) {
    const node = scene.current;
    if (!node) return;
    node.style.setProperty("--gl-depth-x", `${x}px`);
    node.style.setProperty("--gl-depth-y", `${y}px`);
    followGlass(node);
  }
  useEffect(() => { lean(); }, [active, reduced, enableParallax]);
  return <div ref={scene} data-depth-corridor="" role="region" aria-label="3D Depth Corridor Carousel" tabIndex={0}
    className={cn("relative isolate flex h-80 w-full min-w-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-background text-foreground outline-offset-[-3px] focus-visible:outline", className)}
    style={{ perspective: Math.max(150, perspectiveDepth), backgroundImage: "radial-gradient(ellipse at 25% 18%,#55aaba55,transparent 64%),repeating-linear-gradient(120deg,transparent 0 19px,#7897ad33 20px,transparent 21px 35px)" }}
    onPointerMove={event => {
      if (reduced || !enableParallax || event.pointerType !== "mouse") return;
      const b = event.currentTarget.getBoundingClientRect();
      lean(((event.clientX - b.left) / Math.max(1, b.width) - .5) * 15, ((event.clientY - b.top) / Math.max(1, b.height) - .5) * 15);
    }} onPointerLeave={() => lean()} onPointerCancel={() => lean()}
    onKeyDown={event => {
      if (event.target !== event.currentTarget || event.altKey || event.metaKey || event.ctrlKey) return;
      const delta = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!delta) return;
      event.preventDefault(); select(active + delta);
    }}>
    <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
      {layers.map((layer, i) => {
        const offset = i - active, depth = Math.abs(offset), current = i === active;
        if (depth > 3) return null;
        const blur = current ? 0 : Math.max(0, layer.blurAmount ?? Math.min(8, depth * 2.5));
        const transform = `translate3d(calc(${offset * 27}px + var(--gl-depth-x,0px)),calc(${offset * 14}px + var(--gl-depth-y,0px)),${-depth * 120}px) rotateY(${-offset * 6}deg) scale(${1 - depth * .09})`;
        return <div key={layer.id} data-depth-panel={i} data-focus={current ? "clear" : "frosted"} data-glass-host={current ? "" : undefined}
          role="group" aria-label={layer.title ?? `Layer ${i + 1}`} aria-hidden={!current} onClick={() => select(i)}
          className="absolute isolate max-w-[80%] rounded-2xl border border-white/40 bg-white/[.15] p-4 shadow-lg"
          style={{ width: "18rem", zIndex: 5 - depth, transform, opacity: current ? 1 : .72 - depth * .13, filter: blur ? `blur(${blur}px)` : undefined,
            backdropFilter: current ? "blur(3px)" : "blur(9px)", transition: reduced ? "none" : "transform 350ms cubic-bezier(.19,1,.22,1), opacity 220ms, filter 240ms" } as CSSProperties}>
          {current && <GlassLayer backdrop="[data-depth-corridor]" except="[data-depth-panel], [data-depth-nav]" swell={false} pull={false} tint={.16} blur={2}
            optics={{ bendMode: "bezel", bendDepth: .29, refraction: 1.5, zoom: 1.035, rimShine: .7, shadow: .28, dispersion: .18 }} />}
          <div inert={!current} className="relative rounded-xl bg-background/85 p-3 text-foreground">
            {layer.title && <h4 className="mb-1 text-sm font-semibold">{layer.title}</h4>}
            {layer.subtitle && <p className="mb-2 text-xs text-muted-foreground">{layer.subtitle}</p>}
            <div className="text-sm">{layer.content}</div>
          </div>
        </div>;
      })}
    </div>
    <div data-depth-nav="" className="absolute inset-x-2 bottom-2 z-10 flex flex-wrap items-center justify-center gap-1">
      <button type="button" aria-label="Previous layer" disabled={active === 0 || !layers.length} onClick={() => select(active - 1)} className="min-h-10 min-w-10 rounded-full border border-border bg-background text-foreground disabled:opacity-40">‹</button>
      {layers.map((layer, i) => <button type="button" key={layer.id} aria-label={`Show ${layer.title ?? `layer ${i + 1}`}`} aria-pressed={i === active}
        onClick={() => select(i)} className="grid h-8 w-6 place-items-center rounded">
        <span aria-hidden="true" className={cn("h-1.5 rounded-full bg-foreground", i === active ? "w-4" : "w-1.5 opacity-50")} />
      </button>)}
      <button type="button" aria-label="Next layer" disabled={active === last || !layers.length} onClick={() => select(active + 1)} className="min-h-10 min-w-10 rounded-full border border-border bg-background text-foreground disabled:opacity-40">›</button>
    </div>
    <span className="sr-only" role="status">{layers[active]?.title}</span>
  </div>;
}
