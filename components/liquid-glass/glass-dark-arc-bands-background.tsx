"use client";
import { DarkArcBandsBackground } from "@/components/background-gradient/dark-arc-bands-background";
import { createGlassBackground } from "./background-optic";

export type { DarkArcBandsBackgroundProps as GlassDarkArcBandsBackgroundProps } from "@/components/background-gradient/dark-arc-bands-background";
export const GlassDarkArcBandsBackground = createGlassBackground(DarkArcBandsBackground, "GlassDarkArcBandsBackground", "cylinder", "right");
