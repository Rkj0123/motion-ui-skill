"use client";
import { MintLagoonBackground } from "@/components/background-gradient/mint-lagoon-background";
import { createGlassBackground } from "./background-optic";

export type { MintLagoonBackgroundProps as GlassMintLagoonBackgroundProps } from "@/components/background-gradient/mint-lagoon-background";
export const GlassMintLagoonBackground = createGlassBackground(MintLagoonBackground, "GlassMintLagoonBackground", "pebble", "right");
