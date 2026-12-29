"use client";
import { InkWashBackground } from "@/components/background-gradient/ink-wash-background";
import { createGlassBackground } from "./background-optic";

export type { InkWashBackgroundProps as GlassInkWashBackgroundProps } from "@/components/background-gradient/ink-wash-background";
export const GlassInkWashBackground = createGlassBackground(InkWashBackground, "GlassInkWashBackground", "pebble", "left");
