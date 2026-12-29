import type { GlassOptics } from "../glass-layer";

export const actionSurface = "relative isolate inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full border border-white/35 px-4 text-sm font-semibold text-white shadow-[inset_0_1px_2px_#ffffff55,inset_0_-2px_4px_#0003,0_3px_6px_-3px_#10182666] backdrop-blur-sm select-none transition-colors duration-200 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:cursor-not-allowed disabled:opacity-50";

export const actionOptics: GlassOptics = {
  bendMode: "bezel", rimShine: 0.76, bendDepth: 0.78, shadow: 0.36,
};
