"use client";
import { TropicalTideBackground } from "@/components/background-gradient/tropical-tide-background";
import { createGlassBackground } from "./background-optic";

export type { TropicalTideBackgroundProps as GlassTropicalTideBackgroundProps } from "@/components/background-gradient/tropical-tide-background";
export const GlassTropicalTideBackground = createGlassBackground(TropicalTideBackground, "GlassTropicalTideBackground", "pebble", "right");
