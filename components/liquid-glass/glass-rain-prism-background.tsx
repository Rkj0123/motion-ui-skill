"use client";
import { RainPrismBackground } from "@/components/background-gradient/rain-prism-background";
import { createGlassBackground } from "./background-optic";

export type { RainPrismBackgroundProps as GlassRainPrismBackgroundProps } from "@/components/background-gradient/rain-prism-background";
export const GlassRainPrismBackground = createGlassBackground(RainPrismBackground, "GlassRainPrismBackground", "cylinder", "right");
