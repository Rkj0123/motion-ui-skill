"use client";

import { useEffect, useId, useRef, useState, type PointerEvent } from "react";
import { DARK_PRESET, type SceneSettings } from "@/components/craft/v-prism-settings";
import { cn } from "@/lib/utils";
import { bound } from "./lanes/backgrounds/scene";
import { prismRay } from "./lanes/backgrounds/prism-ray";

export interface GlassVPrismProps { settings?: SceneSettings; className?: string }
const spectrum = ["#ff585c", "#ff9c4e", "#f8de6b", "#62e5a9", "#66cdff", "#7a91ff", "#b482ff"];
const format = (points: number[][]) => points.map(p => p.map(n => n.toFixed(2)).join(",")).join(" ");

export function GlassVPrism({ settings, className }: GlassVPrismProps) {
  const s = settings ?? DARK_PRESET;
  const [angle, setAngle] = useState(0);
  const drag = useRef<number | null>(null), frame = useRef(0), next = useRef(0);
  const id = "prism-" + useId().replace(/[^\w-]/g, "");
  const ior = bound(s.ior, 1, 3);
  const t = bound(s.thickness, 0, 6), offset = 4 + t * 5;
  const traces = spectrum.map((_, i) => prismRay(angle, bound(ior + (ior - 1) * (i - 3) * .012, 1, 3.2)));
  const paths = traces.map(points => format(points.slice(1)));
  const incident = format(traces[3].slice(0, 2)), hit = traces[3][1];
  function aim(e: PointerEvent<HTMLDivElement>) {
    const b = e.currentTarget.getBoundingClientRect(), x = b.left + b.width / 2 - e.clientX, y = b.top + b.height / 2 - e.clientY;
    if (Math.hypot(x, y) < 2) return;
    next.current = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
    if (!frame.current) frame.current = requestAnimationFrame(() => { frame.current = 0; setAngle(next.current); });
  }
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  const rim = bound(.3 + s.pointLights + s.spotIntensity * .2, .15, 1);
  return <div role="slider" tabIndex={0} aria-label="Prism light beam angle" aria-valuemin={0} aria-valuemax={360} aria-valuenow={Math.round(angle)}
    aria-valuetext={`${Math.round(angle)} degrees`} data-prism-angle={angle.toFixed(1)} className={cn("relative h-full w-full select-none overflow-hidden focus-visible:outline focus-visible:outline-offset-[-3px]", className)}
    style={{ background: settings ? s.background : "var(--background, #111827)", touchAction: "pan-y" }}
    onPointerDown={e => { if (!e.isPrimary || e.button !== 0) return; drag.current = e.pointerId; e.currentTarget.setPointerCapture(e.pointerId); aim(e); }}
    onPointerMove={e => { if (drag.current === e.pointerId) aim(e); }}
    onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} onLostPointerCapture={() => { drag.current = null; }}
    onKeyDown={e => {
      if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      setAngle(a => e.key === "Home" ? 0 : e.key === "End" ? 360 : (a + (["ArrowLeft", "ArrowDown"].includes(e.key) ? -5 : 5) + 360) % 360);
    }}>
    <svg aria-hidden="true" viewBox="-240 -120 480 240" className="absolute inset-0 h-full w-full">
      <defs>
        <linearGradient id={id + "-face"} x1="0" x2=".92" y1="0" y2="1">
          <stop stopColor={s.prismTint} stopOpacity={bound(.12 + s.ambientLight, .12, .75)}/><stop offset=".48" stopColor="#70b3d5" stopOpacity=".14"/>
          <stop offset=".87" stopColor={s.prismTint} stopOpacity=".04"/><stop offset="1" stopColor="#c8efff" stopOpacity={rim}/>
        </linearGradient>
        <radialGradient id={id + "-flare"}><stop stopColor="#fff"/><stop offset=".18" stopColor="#c9eeff" stopOpacity=".85"/><stop offset="1" stopColor="#84dcff" stopOpacity="0"/></radialGradient>
      </defs>
      <polygon points={`0,-55 ${offset},${-55 - offset} ${56 + offset},${41 - offset} 56,41`} fill={s.prismTint} fillOpacity=".26" stroke="#bad5df" strokeWidth=".65"/>
      <polygon points={`56,41 ${56 + offset},${41 - offset} ${-56 + offset},${41 - offset} -56,41`} fill="#7b9aad" fillOpacity=".38"/>
      <polygon points="0,-55 56,41 -56,41" fill={`url(#${id}-face)`} stroke="#accbdb" strokeOpacity={rim} strokeWidth="1.1"/>
      <polyline points={incident} fill="none" stroke="#294450" strokeWidth="2.6"/>
      <polyline points={incident} fill="none" stroke="#f3fbff" strokeWidth="1.35"/>
      <g fill="none" strokeLinejoin="round" opacity={bound(.36 + s.rainbowGlow * .21, .15, .95)}>
        {paths.map((points, i) => <g key={i}>
          <polyline points={points} stroke={spectrum[i]} strokeWidth={2 + 3 * bound(s.roughness + s.bloom * .4, 0, 1)} opacity=".19"/>
          <polyline data-prism-ray={i} points={points} stroke={spectrum[i]} strokeWidth="1.25"/>
        </g>)}
      </g>
      <circle cx={hit[0]} cy={hit[1]} r={3 + bound(s.spotIntensity + s.bloom, 0, 6) * 3} fill={`url(#${id}-flare)`}/>
    </svg>
  </div>;
}
