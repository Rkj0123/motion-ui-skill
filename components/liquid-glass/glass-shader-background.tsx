"use client";

import { useId, useMemo, useRef, type CSSProperties, type HTMLAttributes } from "react";
import { ShaderBackground, type ShaderBackgroundProps, type ShaderBackgroundVariant } from "@/components/motion/shader-background";
import { cn } from "@/lib/utils";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import { supportsShader, useVisibleScene } from "./lanes/backgrounds/scene";

export type GlassShaderBackgroundProps = ShaderBackgroundProps;
export { SHADER_BACKGROUND_VARIANTS } from "@/components/motion/shader-background";

const cuts: Record<ShaderBackgroundVariant, number> = {
  "mesh-gradient": 3, "grain-gradient": 4, "dot-grid": 2, "dot-orbit": 2, warp: 5, waves: 4, water: 5,
  voronoi: 3, swirl: 5, "smoke-ring": 3, "static-radial-gradient": 3, "neuro-noise": 4, metaballs: 3,
  "god-rays": 5, spiral: 4, dithering: 2, "pulsing-border": 3, "color-panels": 2, "static-mesh-gradient": 3,
  "simplex-noise": 4, "perlin-noise": 4,
};

// Neutral red and green leave the frame alone. Each flute bends it in opposing directions at its two edges.
function fluteMap(count: number) {
  const stops = [[0, 128], [0.38, 128]];
  for (let i = 0; i < count; i++) {
    const left = 0.38 + i * 0.34 / count, w = 0.34 / count;
    for (const [x, red] of [[0, 128], [.09, 33], [.40, 108], [.60, 148], [.91, 223], [1, 128]]) {
      stops.push([left + x * w, red]);
    }
  }
  stops.push([1, 128]);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="4" preserveAspectRatio="none"><defs><linearGradient id="r">${stops.map(([x, r]) => `<stop offset="${x}" stop-color="rgb(${r},128,0)"/>`).join("")}</linearGradient></defs><rect width="100%" height="100%" fill="url(#r)"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function GlassShaderBackground(props: GlassShaderBackgroundProps) {
  const scene = useRef<HTMLDivElement>(null);
  const visible = useVisibleScene(scene);
  const reduced = useMotionPreference();
  const id = "fluted-" + useId().replace(/[^\w-]/g, "");
  const { variant, className, width, height, style, children, ...parameters } = props;
  const attributes: Record<string, unknown> = {}, uniforms: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(parameters)) {
    const host = /^(aria-|data-|on[A-Z])/.test(key) || ["id", "role", "tabIndex", "title", "dir", "lang", "hidden"].includes(key);
    (host ? attributes : uniforms)[key] = value;
  }
  const count = cuts[variant];
  const map = useMemo(() => fluteMap(count), [count]);
  const colors = "colors" in props && Array.isArray(props.colors) ? props.colors : [];
  const a = colors[0] ?? ("colorFront" in props ? props.colorFront : "#71c1d7");
  const b = colors[1] ?? ("colorBack" in props ? props.colorBack : "#373c77");
  const native = { ...uniforms, variant, maxPixelCount: props.maxPixelCount ?? 600_000, ...(reduced ? { speed: 0 } : {}), style: { height: "100%", width: "100%" } } as ShaderBackgroundProps;
  return <div {...attributes as HTMLAttributes<HTMLDivElement>} ref={scene} data-glass-shader={variant} data-flutes={count} className={cn("relative isolate h-full w-full overflow-hidden", className)}
    style={{ width, height, ...style }}>
    <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute">
      <defs><filter id={id} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feImage href={map} width="100%" height="100%" preserveAspectRatio="none" result="cut" />
        <feDisplacementMap in="SourceGraphic" in2="cut" scale={count > 3 ? 16 : 25} xChannelSelector="R" yChannelSelector="G" />
      </filter></defs>
    </svg>
    <div data-shader-field="" className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 28% 22%, ${a}, transparent 65%),repeating-linear-gradient(${100 + count * 4}deg, ${b} 0 8%, ${a} 23%, ${b} 37%)`, filter: `url(#${id})` }}>
      {visible && supportsShader() && <ShaderBackground {...native} />}
    </div>
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0" style={{ left: "38%", width: "34%", background: "linear-gradient(90deg,#ffffff36,transparent 12%,transparent 82%,#0713252b 96%,#ffffff42)", backgroundSize: `${100 / count}% 100%` } as CSSProperties} />
    {children && <div className="relative z-10">{children}</div>}
  </div>;
}
