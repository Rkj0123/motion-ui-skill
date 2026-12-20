"use client";
import { DarkInkFieldBackground } from "@/components/background-gradient/dark-ink-field-background";
import { createGlassBackground } from "./background-optic";

export type { DarkInkFieldBackgroundProps as GlassDarkInkFieldBackgroundProps } from "@/components/background-gradient/dark-ink-field-background";
export const GlassDarkInkFieldBackground = createGlassBackground(DarkInkFieldBackground, "GlassDarkInkFieldBackground", "pebble", "left");
