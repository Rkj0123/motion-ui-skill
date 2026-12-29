"use client";
import { DarkMidnightMeshBackground } from "@/components/background-gradient/dark-midnight-mesh-background";
import { createGlassBackground } from "./background-optic";

export type { DarkMidnightMeshBackgroundProps as GlassDarkMidnightMeshBackgroundProps } from "@/components/background-gradient/dark-midnight-mesh-background";
export const GlassDarkMidnightMeshBackground = createGlassBackground(DarkMidnightMeshBackground, "GlassDarkMidnightMeshBackground", "tablet", "right");
