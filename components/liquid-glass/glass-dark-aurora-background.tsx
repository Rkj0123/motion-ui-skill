"use client";
import { DarkAuroraBackground } from "@/components/background-gradient/dark-aurora-background";
import { createGlassBackground } from "./background-optic";

export type { DarkAuroraBackgroundProps as GlassDarkAuroraBackgroundProps } from "@/components/background-gradient/dark-aurora-background";
export const GlassDarkAuroraBackground = createGlassBackground(DarkAuroraBackground, "GlassDarkAuroraBackground", "pebble", "right");
