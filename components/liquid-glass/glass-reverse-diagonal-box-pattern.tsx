"use client";
import { ReverseDiagonalBoxPattern } from "@/components/background-pattern/reverse-diagonal-box-pattern";
import { createGlassBackground } from "./background-optic";

export type { ReverseDiagonalBoxPatternProps as GlassReverseDiagonalBoxPatternProps } from "@/components/background-pattern/reverse-diagonal-box-pattern";
export const GlassReverseDiagonalBoxPattern = createGlassBackground(ReverseDiagonalBoxPattern, "GlassReverseDiagonalBoxPattern", "cylinder", "left");
