"use client";
import { DotGridPattern } from "@/components/background-pattern/dot-grid-pattern";
import { createGlassBackground } from "./background-optic";

export type { DotGridPatternProps as GlassDotGridPatternProps } from "@/components/background-pattern/dot-grid-pattern";
export const GlassDotGridPattern = createGlassBackground(DotGridPattern, "GlassDotGridPattern", "tablet", "right");
