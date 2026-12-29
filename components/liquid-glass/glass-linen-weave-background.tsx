"use client";
import { LinenWeaveBackground } from "@/components/background-gradient/linen-weave-background";
import { createGlassBackground } from "./background-optic";

export type { LinenWeaveBackgroundProps as GlassLinenWeaveBackgroundProps } from "@/components/background-gradient/linen-weave-background";
export const GlassLinenWeaveBackground = createGlassBackground(LinenWeaveBackground, "GlassLinenWeaveBackground", "cylinder", "right");
