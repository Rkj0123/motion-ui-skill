"use client";
import { CherryPetalBackground } from "@/components/background-gradient/cherry-petal-background";
import { createGlassBackground } from "./background-optic";

export type { CherryPetalBackgroundProps as GlassCherryPetalBackgroundProps } from "@/components/background-gradient/cherry-petal-background";
export const GlassCherryPetalBackground = createGlassBackground(CherryPetalBackground, "GlassCherryPetalBackground", "pebble", "right");
