"use client";

import { useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { ShootingStars, type ShootingStarsProps } from "@/components/craft/shooting-stars";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import { GlassLayer, followGlass } from "./glass-layer";
import { bound } from "./lanes/backgrounds/scene";

export type GlassShootingStarsProps = ShootingStarsProps;

function SkyLens({ place, reduced, paused, trail }: { place: React.RefObject<((x: number, y: number) => void) | null>; reduced: boolean; paused: boolean; trail: string }) {
  const lens = useRef<HTMLDivElement>(null);
  const [pulse, setPulse] = useState(0);
  return <div ref={node => {
    lens.current = node;
    place.current = node ? (x, y) => {
      const parent = node.offsetParent as HTMLElement | null;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const r = node.offsetWidth / 2;
      node.style.left = `${bound(x - rect.left, r, Math.max(r, rect.width - r))}px`;
      node.style.top = `${bound(y - rect.top, r, Math.max(r, rect.height - r))}px`;
      followGlass(node);
      setPulse(n => n + 1);
    } : null;
  }} data-glass-host="" data-sky-objective="" data-impact={pulse} aria-hidden="true"
    className="pointer-events-none absolute z-0 aspect-square w-[24%] max-w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/40 bg-white/[.07] shadow-[inset_0_2px_6px_#ffffff55] backdrop-blur-[.4px]"
    style={{ left: "36%", top: "43%" }}>
    <GlassLayer backdrop="[data-shooting-sky]" live={!reduced && !paused} pulse={pulse} pull={false} tint={0.025}
      optics={{ bendMode: "bezel", bendDepth: 0.95, refraction: 1.9, zoom: 1.38, dispersion: 0.48, rimShine: 0.85, shadow: 0.15, tintColor: trail }} />
  </div>;
}

export function GlassShootingStars({ children, clickToSpawn = true, paused = false, trailColor = "#38bdf8", onClick, onKeyDown, ...props }: GlassShootingStarsProps) {
  const place = useRef<((x: number, y: number) => void) | null>(null);
  const reduced = useMotionPreference();
  function impact(event: ReactMouseEvent<HTMLDivElement>) {
    onClick?.(event);
    if (clickToSpawn && !paused && !reduced && !event.defaultPrevented) place.current?.(event.clientX, event.clientY);
  }
  return <ShootingStars {...props} data-shooting-sky="" clickToSpawn={clickToSpawn && !paused} trailColor={trailColor} paused={paused}
    onClick={impact} onKeyDown={event => {
      onKeyDown?.(event);
      if (event.defaultPrevented || event.currentTarget !== event.target || !clickToSpawn || paused || reduced || !["Enter", " "].includes(event.key)) return;
      event.preventDefault();
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 }));
    }}>
    <SkyLens place={place} reduced={reduced} paused={paused} trail={trailColor} />
    {children && <div className="relative z-10">{children}</div>}
  </ShootingStars>;
}
