"use client";
import { DarkRoseNoirBackground } from "@/components/background-gradient/dark-rose-noir-background";
import { createGlassBackground } from "./background-optic";

export type { DarkRoseNoirBackgroundProps as GlassDarkRoseNoirBackgroundProps } from "@/components/background-gradient/dark-rose-noir-background";
export const GlassDarkRoseNoirBackground = createGlassBackground(DarkRoseNoirBackground, "GlassDarkRoseNoirBackground", "pebble", "right");
