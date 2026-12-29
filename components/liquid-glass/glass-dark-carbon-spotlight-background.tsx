"use client";
import { DarkCarbonSpotlightBackground } from "@/components/background-gradient/dark-carbon-spotlight-background";
import { createGlassBackground } from "./background-optic";

export type { DarkCarbonSpotlightBackgroundProps as GlassDarkCarbonSpotlightBackgroundProps } from "@/components/background-gradient/dark-carbon-spotlight-background";
export const GlassDarkCarbonSpotlightBackground = createGlassBackground(DarkCarbonSpotlightBackground, "GlassDarkCarbonSpotlightBackground", "cylinder", "right");
