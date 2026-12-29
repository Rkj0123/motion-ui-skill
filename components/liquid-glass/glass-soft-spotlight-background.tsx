"use client";
import { SoftSpotlightBackground } from "@/components/background-gradient/soft-spotlight-background";
import { createGlassBackground } from "./background-optic";

export type { SoftSpotlightBackgroundProps as GlassSoftSpotlightBackgroundProps } from "@/components/background-gradient/soft-spotlight-background";
export const GlassSoftSpotlightBackground = createGlassBackground(SoftSpotlightBackground, "GlassSoftSpotlightBackground", "pebble", "right");
