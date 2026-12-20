"use client";
import { HalftonePopBackground } from "@/components/background-gradient/halftone-pop-background";
import { createGlassBackground } from "./background-optic";

export type { HalftonePopBackgroundProps as GlassHalftonePopBackgroundProps } from "@/components/background-gradient/halftone-pop-background";
export const GlassHalftonePopBackground = createGlassBackground(HalftonePopBackground, "GlassHalftonePopBackground", "tablet", "right");
