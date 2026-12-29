"use client";
import { AuroraBackground } from "@/components/background-gradient/aurora-background";
import { createGlassBackground } from "./background-optic";

export type { AuroraBackgroundProps as GlassAuroraBackgroundProps } from "@/components/background-gradient/aurora-background";
export const GlassAuroraBackground = createGlassBackground(AuroraBackground, "GlassAuroraBackground", "pebble", "right");
