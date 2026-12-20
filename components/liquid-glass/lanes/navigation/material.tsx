"use client";

import { useNavigationBounds } from "./bounds";
import { useSyncExternalStore } from "react";
import { GlassLayer, GlassStyles, type GlassLayerProps, type GlassOptics } from "../../glass-layer";

const query = "(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce), (forced-colors: active)";
const subscribe = (changed: () => void) => {
  const media = window.matchMedia(query);
  media.addEventListener("change", changed);
  return () => media.removeEventListener("change", changed);
};
const still = () => window.matchMedia(query).matches;
const onServer = () => true;

const profiles = {
  anchor:    { tint: .48, blur: 3, depth: .29, bend: 1.65, shine: .78, zoom: 1.015, shadow: .50 },
  panel:     { tint: .80, blur: 8, depth: .11, bend: 1.38, shine: .58, zoom: 1.005, shadow: .58 },
  selection: { tint: .39, blur: 2, depth: .54, bend: 1.82, shine: .84, zoom: 1.035, shadow: .34 },
  rail:      { tint: .68, blur: 5, depth: .17, bend: 1.36, shine: .48, zoom: 1.008, shadow: .28 },
  edge:      { tint: .31, blur: 1, depth: .88, bend: 1.72, shine: .86, zoom: 1.040, shadow: .18 },
  lens:      { tint: .26, blur: 2, depth: .80, bend: 1.91, shine: .75, zoom: 1.070, shadow: .24 },
  threshold: { tint: .45, blur: 2, depth: .55, bend: 1.62, shine: .79, zoom: 1.025, shadow: .42 },
  page:      { tint: .70, blur: 4, depth: .08, bend: 1.31, shine: .42, zoom: 1.002, shadow: .31 },
} as const;

type Profile = keyof typeof profiles;
const optics = Object.fromEntries(Object.entries(profiles).map(([role, p]) => [
  role, [false, true].map(engaged => ({
    bendMode: "bezel", bendDepth: p.depth, refraction: p.bend + (engaged ? .41 : 0),
    rimShine: Math.min(1, p.shine + (engaged ? .15 : 0)), zoom: p.zoom + (engaged ? .014 : 0),
    dispersion: .22, saturation: 1.13, shadow: p.shadow, borderAlpha: .23, outlineAlpha: .09,
  } satisfies GlassOptics)),
])) as Record<Profile, GlassOptics[]>;

const fallback = `
[data-nav-bounded]{max-inline-size:calc(100dvw - 16px);max-block-size:calc(100dvh - 16px);overflow-y:auto;overscroll-behavior:contain}
[data-nav-facet]{position:absolute;inset:0;border-radius:inherit;z-index:-1;pointer-events:none;background:linear-gradient(143deg,rgba(255,255,255,.22),transparent 38%,transparent 68%,rgba(255,255,255,.11));box-shadow:inset 0 1px 0 rgba(255,255,255,.58),inset 0 -1px 0 rgba(0,0,0,.12)}
[data-nav-facet="on"]{box-shadow:inset 0 1.5px rgba(255,255,255,.82),inset 0 -1px rgba(0,0,0,.24)}
[data-glass-ready]>[data-nav-facet]{display:none}
@media(forced-colors:active){[data-nav-facet]{display:none}[data-nav-optic]{outline:1px solid CanvasText}}
@media(prefers-reduced-motion:reduce){[data-nav-optic],[data-nav-optic] *{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important}}
@media(prefers-reduced-transparency:reduce){[data-nav-optic]:not([data-glass-ready]){backdrop-filter:none}}
`;

/** Place inside the source element that actually selects, moves, opens or changes size. */
export function NavigationMaterial({ kind, engaged = false, signal, tinted = false, trigger, when = true, bounded = false }: {
  kind: Profile; engaged?: boolean; signal?: unknown; tinted?: boolean; trigger?: string; when?: boolean; bounded?: boolean;
}) {
  const paused = useSyncExternalStore(subscribe, still, onServer);
  const bounds = useNavigationBounds(bounded && when);
  const p = profiles[kind];
  const hand = kind === "anchor" || kind === "threshold";
  const props: GlassLayerProps = {
    material: tinted ? "tinted" : "clear", tint: p.tint, blur: p.blur,
    optics: optics[kind][engaged ? 1 : 0], swell: hand, pull: false, disabled: paused,
    pulse: signal, pulseHold: .09, trigger,
    slack: kind === "selection" || kind === "lens" ? { x: 72, y: 32 } : kind === "panel" || kind === "rail" ? { y: 48 } : 0,
  };
  return <>
    {when && !paused ? <GlassLayer {...props} /> : <GlassStyles />}
    <span ref={bounds} aria-hidden="true" data-nav-facet={engaged ? "on" : "rest"} />
    <style href="motion-ui-navigation-glass" precedence="default">{fallback}</style>
  </>;
}
