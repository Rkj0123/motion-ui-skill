"use client";
import { FineGrainPattern } from "@/components/background-pattern/fine-grain-pattern";
import { createGlassBackground } from "./background-optic";

export type { FineGrainPatternProps as GlassFineGrainPatternProps } from "@/components/background-pattern/fine-grain-pattern";
export const GlassFineGrainPattern = createGlassBackground(FineGrainPattern, "GlassFineGrainPattern", "tablet", "right");
