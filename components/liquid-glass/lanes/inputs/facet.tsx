"use client";

import { type CSSProperties, type ReactNode } from "react";
import { GlassLayer } from "../../glass-layer";

type Finish = "neutral" | "active" | "good" | "invalid";
const tint = {
  neutral: "color-mix(in srgb, var(--surface, Canvas) 88%, var(--foreground, CanvasText))",
  active: "color-mix(in srgb, var(--surface, Canvas) 67%, #5199cf)",
  good: "color-mix(in srgb, var(--surface, Canvas) 65%, #309171)",
  invalid: "color-mix(in srgb, var(--surface, Canvas) 64%, #c65463)",
} satisfies Record<Finish, string>;

export function InputFacet({ part, finish = "neutral", pulse, children, style, decorative, material = "tinted" }: {
  part: string; finish?: Finish; pulse?: unknown; children?: ReactNode; style?: CSSProperties; decorative?: boolean; material?: "clear" | "tinted";
}) {
  return (
    <span aria-hidden={decorative || children == null ? true : undefined} data-glass-host="" data-input-facet={part} data-finish={finish}
      style={{
        position: "relative", isolation: "isolate", pointerEvents: "none", flexShrink: 0,
        display: "inline-grid", placeItems: "center", verticalAlign: "middle", borderRadius: 20,
        width: 22, height: 22, backgroundColor: tint[finish],
        boxShadow: "inset 0 1px 1px #ffffffa6, inset 0 -1px 2px #21324d52, 0 1px 2px #12253720",
        ...style,
      }}>
      <GlassLayer material={material} tint={0.55} blur={1.25} except={'input, textarea, [contenteditable], [data-input-facet]'} pulse={pulse} pulseHold={0.09} pull={false}
        optics={{ bendMode: "bezel", rimShine: 0.65, refraction: 1.3, bevel: 1.25, fresnel: 0.8, reflection: 0.7, rimWidth: 0.85, shadow: 0.35 }} />
      {children != null && <span style={{ position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{children}</span>}
    </span>
  );
}

export function InputWell({ part, invalid = false, children }: {part: string; invalid?: boolean; children: ReactNode}) {
  return <span data-input-well="" style={{display:"grid", position:"relative", isolation:"isolate", width:"100%", minWidth:0, borderRadius:10}}>
    <style href="liquid-glass-input-well" precedence="component">{`
      [data-input-well]>:is(input,textarea){background:transparent}
      [data-input-well]:focus-within{outline:2px solid var(--focus-ring,Highlight);outline-offset:2px}
      [data-input-well]:focus-within>[data-glass-host]{filter:brightness(1.04)}
    `}</style>
    <InputFacet part={part} finish={invalid ? "invalid" : "neutral"} pulse={invalid}
      style={{ position:"absolute", inset:0, width:"auto", height:"auto", borderRadius:"inherit", zIndex:-1 }} />
    {children}
  </span>;
}
