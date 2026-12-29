"use client";
import { DarkTealDepthBackground } from "@/components/background-gradient/dark-teal-depth-background";
import { createGlassBackground } from "./background-optic";

export type { DarkTealDepthBackgroundProps as GlassDarkTealDepthBackgroundProps } from "@/components/background-gradient/dark-teal-depth-background";
export const GlassDarkTealDepthBackground = createGlassBackground(DarkTealDepthBackground, "GlassDarkTealDepthBackground", "pebble", "left");
