"use client";
import { PaperFoldBackground } from "@/components/background-gradient/paper-fold-background";
import { createGlassBackground } from "./background-optic";

export type { PaperFoldBackgroundProps as GlassPaperFoldBackgroundProps } from "@/components/background-gradient/paper-fold-background";
export const GlassPaperFoldBackground = createGlassBackground(PaperFoldBackground, "GlassPaperFoldBackground", "tablet", "left");
