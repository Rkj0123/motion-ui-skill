"use client";
import { SandDriftBackground } from "@/components/background-gradient/sand-drift-background";
import { createGlassBackground } from "./background-optic";

export type { SandDriftBackgroundProps as GlassSandDriftBackgroundProps } from "@/components/background-gradient/sand-drift-background";
export const GlassSandDriftBackground = createGlassBackground(SandDriftBackground, "GlassSandDriftBackground", "cylinder", "right");
