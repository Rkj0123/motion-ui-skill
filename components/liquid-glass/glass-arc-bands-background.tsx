"use client";
import { ArcBandsBackground } from "@/components/background-gradient/arc-bands-background";
import { createGlassBackground } from "./background-optic";

export type { ArcBandsBackgroundProps as GlassArcBandsBackgroundProps } from "@/components/background-gradient/arc-bands-background";
export const GlassArcBandsBackground = createGlassBackground(ArcBandsBackground, "GlassArcBandsBackground", "cylinder", "right");
