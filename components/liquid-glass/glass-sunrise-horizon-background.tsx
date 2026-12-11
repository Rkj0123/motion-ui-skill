"use client";
import { SunriseHorizonBackground } from "@/components/background-gradient/sunrise-horizon-background";
import { createGlassBackground } from "./background-optic";

export type { SunriseHorizonBackgroundProps as GlassSunriseHorizonBackgroundProps } from "@/components/background-gradient/sunrise-horizon-background";
export const GlassSunriseHorizonBackground = createGlassBackground(SunriseHorizonBackground, "GlassSunriseHorizonBackground", "cylinder", "left");
