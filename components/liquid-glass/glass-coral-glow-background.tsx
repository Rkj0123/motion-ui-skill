"use client";
import { CoralGlowBackground } from "@/components/background-gradient/coral-glow-background";
import { createGlassBackground } from "./background-optic";

export type { CoralGlowBackgroundProps as GlassCoralGlowBackgroundProps } from "@/components/background-gradient/coral-glow-background";
export const GlassCoralGlowBackground = createGlassBackground(CoralGlowBackground, "GlassCoralGlowBackground", "pebble", "right");
