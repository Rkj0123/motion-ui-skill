"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { GlassLayer, type GlassOptics } from "../../glass-layer";

type Instrument = "reading" | "rail" | "chip" | "control" | "tooltip" | "lens";
const profiles: Record<Instrument, GlassOptics> = {
  reading: { bendMode: "bezel", bendDepth: .24, rimShine: .67, refraction: 1.32, zoom: 1.006 },
  rail: { bendMode: "bezel", bendDepth: .13, rimShine: .53, refraction: 1.18 },
  chip: { bendMode: "bezel", bendDepth: .62, rimShine: .83, refraction: 1.47 },
  control: { bendMode: "bezel", bendDepth: .47, rimShine: .8, refraction: 1.54 },
  tooltip: { bendMode: "bezel", bendDepth: .37, rimShine: .68, refraction: 1.39 },
  lens: { bendMode: "bezel", bendDepth: .74, rimShine: .87, refraction: 1.68, zoom: 1.025 },
};
const query = "(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce), (forced-colors: active)";
function subscribe(change: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
}
const staticMaterial = () => window.matchMedia(query).matches;
const onServer = () => true;

const skin = `
:where([data-glass-instrument]){position:relative;isolation:isolate}
[data-instrument-pane]{position:absolute;inset:0;z-index:-1;pointer-events:none;border-radius:inherit;background-color:color-mix(in srgb, currentColor 4%, transparent);box-shadow:inset 0 1px 0 #fff7,inset 0 -1px 0 #10293938}
[data-instrument-pane]::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(137deg,#ffffff26 0%,transparent 38%,transparent 73%,#d7efff21);pointer-events:none}
[data-instrument-pane][data-engaged]{box-shadow:inset 0 1px 0 #fffc,inset 0 -1px 0 #356d994d}
[data-instrument-pane][data-glass-ready]::after{opacity:0}
[data-glass-mark="ink"]{filter:drop-shadow(0 -.55px .22px #e8faff99) drop-shadow(0 .8px .35px #0a294070)}
[data-glass-mark="cell"]{box-shadow:inset 0 1px 0 #ffffff70,inset 0 -1px 0 #24405d45;border-radius:3px}
[data-glass-mark="row"]>td{transition:background-color 140ms ease-out,box-shadow 140ms ease-out}
[data-glass-mark="row"]:is(:hover,:focus-within,[aria-selected=true],[data-selected=true])>td{background-color:color-mix(in srgb, currentColor 5%,transparent);box-shadow:inset 0 1px #b6dbeb75,inset 0 -1px #5f809a33}
@media(prefers-reduced-motion:reduce){[data-glass-mark="row"]>td{transition:none}}
@media(forced-colors:active){[data-instrument-pane]{outline:1px solid CanvasText}[data-glass-mark="ink"]{filter:none}}
`;

export function DataOptic({ kind, active = false, signal, repeated = false }: {
  kind: Instrument; active?: boolean; signal?: unknown; repeated?: boolean;
}) {
  const pane = useRef<HTMLSpanElement>(null);
  const [engaged, setEngaged] = useState(false);
  const still = useSyncExternalStore(subscribe, staticMaterial, onServer);
  // Large tables and heatmaps keep their idle marks in CSS. Only an operated control needs a lens.
  useEffect(() => {
    if (!repeated || still) return;
    const host = pane.current?.parentElement;
    if (!host) return;
    const enter = () => setEngaged(true);
    const leave = () => setEngaged(host.matches(":hover,:focus-within"));
    host.addEventListener("pointerenter", enter);
    host.addEventListener("focusin", enter);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("focusout", leave);
    return () => {
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("focusin", enter);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("focusout", leave);
    };
  }, [repeated, still]);
  return <>
    <span aria-hidden="true" ref={pane} data-glass-host="" data-instrument-pane={kind} data-engaged={active || engaged || undefined}>
      {!still && (!repeated || engaged || active) && (
        <GlassLayer material="clear" tint={kind === "tooltip" ? .72 : .38} blur={kind === "tooltip" ? 5 : 1.5}
          swell={false} pull={false} optics={profiles[kind]} pulse={signal ?? active}
          slack={kind === "lens" || kind === "tooltip" ? { x: 64, y: 48 } : 0} />
      )}
    </span>
    <style href="motion-ui-data-instruments" precedence="default">{skin}</style>
  </>;
}
