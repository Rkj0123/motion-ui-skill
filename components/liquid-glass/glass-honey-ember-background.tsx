"use client";
import { HoneyEmberBackground } from "@/components/background-gradient/honey-ember-background";
import { createGlassBackground } from "./background-optic";

export type { HoneyEmberBackgroundProps as GlassHoneyEmberBackgroundProps } from "@/components/background-gradient/honey-ember-background";
export const GlassHoneyEmberBackground = createGlassBackground(HoneyEmberBackground, "GlassHoneyEmberBackground", "pebble", "left");
