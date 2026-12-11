"use client";

import { useId, useMemo, useRef } from "react";
import type { MeteorsProps } from "@/components/craft/meteors";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import { bound, useVisibleScene } from "./lanes/backgrounds/scene";

export type GlassMeteorsProps = MeteorsProps;

export function GlassMeteors({ number = 20, color = "#94a3b8", trailColor = "#64748b", tailLength = 60,
  angle = 215, minDelay = .2, maxDelay = 1.2, minDuration = 2, maxDuration = 8, className, children, ...props }: GlassMeteorsProps) {
  const scene = useRef<HTMLDivElement>(null);
  const visible = useVisibleScene(scene);
  const reduced = useMotionPreference();
  const id = "meteor-" + useId().replace(/[^\w-]/g, "");
  const streaks = useMemo(() => {
    // A repeatable constellation prevents hydration jumps and keeps every optical copy in phase.
    let seed = 0x765143;
    const sample = () => ((seed = Math.imul(seed, 1664525) + 1013904223 | 0) >>> 0) / 4294967296;
    return Array.from({ length: bound(Math.floor(number), 0, 180) }, () => ({
      x: -250 + sample() * 940, y: -60 - sample() * 180, phase: sample(),
      delay: minDelay + sample() * (maxDelay - minDelay), duration: Math.max(.1, minDuration + sample() * (maxDuration - minDuration)),
    }));
  }, [number, minDelay, maxDelay, minDuration, maxDuration]);
  const band = "205,-10 305,-10 222,250 122,250";
  return <div {...props} ref={scene} className={cn("pointer-events-none absolute inset-0 isolate overflow-hidden", className)}>
    <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id + "-tail"}><stop stopColor={trailColor}/><stop offset="1" stopColor={trailColor} stopOpacity="0"/></linearGradient>
        <linearGradient id={id + "-face"} x2="1" y2=".2" gradientUnits="objectBoundingBox"><stop stopColor="#d5f9ff" stopOpacity=".2"/><stop offset=".1" stopColor="#a2f1ff" stopOpacity=".025"/><stop offset=".87" stopColor="#355783" stopOpacity=".04"/><stop offset="1" stopColor="#e1f5ff" stopOpacity=".3"/></linearGradient>
        <clipPath id={id + "-aperture"}><polygon points={band}/></clipPath>
        <mask id={id + "-outside"}><rect width="100%" height="100%" fill="white"/><polygon points={band} fill="black"/></mask>
        <g id={id + "-field"}>
          {!reduced && streaks.map(({ x, y, duration, phase, delay }, i) => <g key={i} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <g>{visible && <animateTransform attributeName="transform" type="translate" from="0 0" to="-880 0" dur={duration + "s"} begin={delay - phase * duration + "s"} repeatCount="indefinite"/>}
              <rect x="0" y="-.75" width={Math.max(0, tailLength)} height="1.5" fill={`url(#${id}-tail)`}/><circle r="1.65" fill={color}/></g>
          </g>)}
        </g>
      </defs>
      <use href={`#${id}-field`} mask={`url(#${id}-outside)`} />
      <g clipPath={`url(#${id}-aperture)`} data-meteor-transmission="">
        <use href={`#${id}-field`} transform="translate(-19 -7) scale(1.11 1.07)"/>
        <use href={`#${id}-field`} transform="translate(-16 -8) scale(1.11 1.07)" opacity=".27"/>
      </g>
      <polygon points={band} fill={`url(#${id}-face)`} stroke="#e1f7ff" strokeOpacity=".46" strokeWidth=".8" />
    </svg>
    {children && <div className="pointer-events-auto relative z-10 flex h-full w-full items-center justify-center">{children}</div>}
  </div>;
}
