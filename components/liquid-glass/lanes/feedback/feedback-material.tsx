"use client";

import { useMotionPreference } from "../../../../lib/hooks/use-motion-preference";
import { GlassLayer, type GlassOptics } from "../../glass-layer";
import "./feedback-material.css";

const surfaces: Record<"pane" | "lens", GlassOptics> = {
  pane: { bendMode: "bezel", bendDepth: .69, rimShine: .64, rimWidth: .86, shadow: .42, cursorLight: false },
  lens: { bendMode: "bezel", bendDepth: .93, rimShine: .84, reflection: 1.08, shadow: .32 },
};

export function FeedbackFace({ kind = "pane", signal }: { kind?: keyof typeof surfaces; signal?: unknown }) {
  const reduced = useMotionPreference();
  return <GlassLayer material="tinted" optics={surfaces[kind]} swell={kind === "lens" && !reduced}
    pull={false} pulse={signal} pulseHold={0.09} />;
}
