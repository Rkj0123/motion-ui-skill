"use client";
import { DarkEmberBackground } from "@/components/background-gradient/dark-ember-background";
import { createGlassBackground } from "./background-optic";

export type { DarkEmberBackgroundProps as GlassDarkEmberBackgroundProps } from "@/components/background-gradient/dark-ember-background";
export const GlassDarkEmberBackground = createGlassBackground(DarkEmberBackground, "GlassDarkEmberBackground", "pebble", "right");
