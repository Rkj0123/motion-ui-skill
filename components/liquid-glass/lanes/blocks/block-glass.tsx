"use client";

import { useMotionPreference } from "../../../../lib/hooks/use-motion-preference";
import { GlassLayer, type GlassOptics } from "../../glass-layer";
import "./blocks.css";

const optics: Record<"plate" | "strip" | "tab", GlassOptics> = {
  plate: { bendMode: "bezel", bendDepth: .43, rimShine: .62, shadow: .14, reflection: .7 },
  strip: { bendMode: "bezel", bendDepth: .68, rimShine: .81, shadow: .12, reflection: .88 },
  tab: { bendMode: "bezel", bendDepth: .76, rimShine: .86, shadow: .18, reflection: .94 },
};

export function BlockGlass({ cut, signal }: { cut: keyof typeof optics; signal?: unknown }) {
  const reduced = useMotionPreference();
  return <span aria-hidden="true" data-glass-host="" data-block-glass={cut}>
    <GlassLayer material="tinted" optics={optics[cut]} swell={false} pull={false}
      pulse={reduced ? undefined : signal} pulseHold={.1}/>
  </span>;
}
