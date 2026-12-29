"use client";

import { useRef, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import type { OrganicShimmerProps } from "@/components/motion/organic-shimmer";
import { followGlass, GlassLayer } from "./glass-layer";
import { useVisibleScene } from "./lanes/backgrounds/scene";

export type GlassOrganicShimmerProps = OrganicShimmerProps;

export function GlassOrganicShimmer({ duration = 2.4, children, className }: GlassOrganicShimmerProps) {
  const stage = useRef<HTMLDivElement>(null);
  const visible = useVisibleScene(stage);
  const reduced = useMotionPreference();
  const pass = Math.max(0.12, duration);
  return <div ref={stage} data-shimmer-surface="" className={cn("relative isolate overflow-hidden rounded-2xl border border-border bg-card p-6 text-card-foreground", className)}>
    <div>{children ?? <div aria-hidden="true" className="space-y-3">
      <div className="h-4 w-1/3 rounded bg-muted" /><div className="h-3 w-3/4 rounded bg-muted/70" /><div className="h-3 w-1/2 rounded bg-muted/70" />
    </div>}</div>
    <style>{`@keyframes mui-glass-shimmer-pass{from{transform:translateX(-130%) skewX(-12deg)}to{transform:translateX(510%) skewX(-12deg)}}`}</style>
    <div aria-hidden="true" data-glass-host="" data-shimmer-caustic="" className="pointer-events-none absolute inset-y-0 z-10 w-[22%] skew-x-[-12deg] rounded-[45%] border-x border-white/30 bg-gradient-to-r from-transparent via-white/15 to-transparent"
      onAnimationStart={() => stage.current && followGlass(stage.current)}
      onAnimationIteration={() => stage.current && followGlass(stage.current)}
      style={{ left: visible && !reduced ? 0 : "61%", animation: visible && !reduced ? `mui-glass-shimmer-pass ${pass + 1.2}s linear(0, .08 12%, .9 ${pass / (pass + 1.2) * 88}%, 1 ${pass / (pass + 1.2) * 100}%, 1) infinite` : "none" } as CSSProperties}>
      <GlassLayer backdrop="[data-shimmer-surface]" slack={{ x: 96, y: 12 }} swell={false} pull={false} tint={0.02}
        optics={{ bendMode: "bezel", bendDepth: 0.85, refraction: 1.45, zoom: 1.035, rimShine: 0.66, shadow: 0.08, dispersion: 0.17 }} />
    </div>
  </div>;
}
