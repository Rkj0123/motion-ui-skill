"use client";

import { useMotionPreference } from "../../../../lib/hooks/use-motion-preference";
import { GlassLayer, type GlassOptics } from "../../glass-layer";
import "./transcript-material.css";

const edge: GlassOptics = {
  bendMode: "bezel", bendDepth: 0.5, refraction: 1.32, rimShine: 0.66,
  bevel: 0.8, reflection: 0.66, shadow: 0.12, borderAlpha: 0.24,
};

// The optical surface is separate from the log, editable content and its selection.
export function TranscriptLens({ signal, tone = "ink" }: {
  signal?: string | number | boolean;
  tone?: "ink" | "aqua" | "amber" | "iris";
}) {
  const reduced = useMotionPreference();
  return <span aria-hidden="true" data-glass-host="" data-transcript-lens={tone}>
    <GlassLayer material="tinted" optics={edge} swell={false} pull={false}
      pulse={reduced ? undefined : signal} pulseHold={0.12} />
  </span>;
}
