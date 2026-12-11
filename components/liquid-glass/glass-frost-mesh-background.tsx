"use client";
import { FrostMeshBackground } from "@/components/background-gradient/frost-mesh-background";
import { createGlassBackground } from "./background-optic";

export type { FrostMeshBackgroundProps as GlassFrostMeshBackgroundProps } from "@/components/background-gradient/frost-mesh-background";
export const GlassFrostMeshBackground = createGlassBackground(FrostMeshBackground, "GlassFrostMeshBackground", "tablet", "right");
