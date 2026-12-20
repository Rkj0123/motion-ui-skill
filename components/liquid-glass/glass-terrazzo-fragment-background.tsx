"use client";
import { TerrazzoFragmentBackground } from "@/components/background-gradient/terrazzo-fragment-background";
import { createGlassBackground } from "./background-optic";

export type { TerrazzoFragmentBackgroundProps as GlassTerrazzoFragmentBackgroundProps } from "@/components/background-gradient/terrazzo-fragment-background";
export const GlassTerrazzoFragmentBackground = createGlassBackground(TerrazzoFragmentBackground, "GlassTerrazzoFragmentBackground", "tablet", "right");
