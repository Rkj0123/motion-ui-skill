"use client";

import { useEffect, useRef } from "react";
import { useMotionPreference } from "../../../../lib/hooks/use-motion-preference";
import { followGlass, GlassLayer, type GlassOptics } from "../../glass-layer";
import "./card-facet.css";

const cuts = {
  pane: { bendMode: "bezel", bendDepth: 0.66, refraction: 1.45, rimShine: 0.66, shadow: 0.34 },
  seal: { bendMode: "bezel", bendDepth: 0.9, refraction: 1.7, rimShine: 0.82, shadow: 0.25 },
  rail: { bendMode: "bezel", bendDepth: 0.74, refraction: 1.54, rimShine: 0.83, shadow: 0.21 },
} satisfies Record<string, GlassOptics>;

type Cut = keyof typeof cuts | "rim";
type Pigment = "mist" | "ice" | "tide" | "iris" | "amber" | "rose";

export function CardFacet({
  cut,
  pigment = "mist",
  signal,
}: {
  cut: Cut;
  pigment?: Pigment;
  signal?: string | number | boolean;
}) {
  const host = useRef<HTMLSpanElement>(null);
  const reduced = useMotionPreference();

  useEffect(() => {
    if (host.current && !reduced && signal !== undefined && cut !== "rim") followGlass(host.current);
  }, [cut, signal, reduced]);

  return (
    <span ref={host} data-card-facet={cut} data-card-pigment={pigment}
      data-glass-host={cut === "rim" ? undefined : ""} aria-hidden="true">
      {cut !== "rim" && (
        <GlassLayer material="tinted" optics={cuts[cut]} swell={false} pull={false}
          pulse={reduced ? undefined : signal} pulseHold={0.075} />
      )}
    </span>
  );
}
