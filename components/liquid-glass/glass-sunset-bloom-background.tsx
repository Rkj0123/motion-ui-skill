"use client";
import { SunsetBloomBackground } from "@/components/background-gradient/sunset-bloom-background";
import { createGlassBackground } from "./background-optic";

export type { SunsetBloomBackgroundProps as GlassSunsetBloomBackgroundProps } from "@/components/background-gradient/sunset-bloom-background";
export const GlassSunsetBloomBackground = createGlassBackground(SunsetBloomBackground, "GlassSunsetBloomBackground", "pebble", "right");
