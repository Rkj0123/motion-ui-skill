"use client";
import { GraphPaperPattern } from "@/components/background-pattern/graph-paper-pattern";
import { createGlassBackground } from "./background-optic";

export type { GraphPaperPatternProps as GlassGraphPaperPatternProps } from "@/components/background-pattern/graph-paper-pattern";
export const GlassGraphPaperPattern = createGlassBackground(GraphPaperPattern, "GlassGraphPaperPattern", "tablet", "right");
