"use client";
import { DiagonalBoxPattern } from "@/components/background-pattern/diagonal-box-pattern";
import { createGlassBackground } from "./background-optic";

export type { DiagonalBoxPatternProps as GlassDiagonalBoxPatternProps } from "@/components/background-pattern/diagonal-box-pattern";
export const GlassDiagonalBoxPattern = createGlassBackground(DiagonalBoxPattern, "GlassDiagonalBoxPattern", "cylinder", "right");
