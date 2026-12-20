"use client";
import { LineGridPattern } from "@/components/background-pattern/line-grid-pattern";
import { createGlassBackground } from "./background-optic";

export type { LineGridPatternProps as GlassLineGridPatternProps } from "@/components/background-pattern/line-grid-pattern";
export const GlassLineGridPattern = createGlassBackground(LineGridPattern, "GlassLineGridPattern", "cylinder", "right");
