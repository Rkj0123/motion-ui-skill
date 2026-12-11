"use client";

import { Bookmark } from "lucide-react";
import { forwardRef, useState } from "react";
import { cn } from "../../lib/cn";
import type { BookmarkSaveButtonProps } from "../buttons/bookmark-save-button";
import { GlassLayer, type GlassOptics } from "./glass-layer";

export type GlassBookmarkSaveButtonProps = BookmarkSaveButtonProps;

const clear: GlassOptics = {
  bendMode: "bezel", bendDepth: 0.64, refraction: 1.25, rimShine: 0.76,
  tintColor: "#edf3f7", outlineAlpha: 0.18, dark: { tintColor: "#182733" },
};
const amber: GlassOptics = { ...clear, tintColor: "#ffcb71", dark: { tintColor: "#88570d" } };
const labelLayer = "col-start-1 row-start-1 transition-opacity duration-200 motion-reduce:transition-none";

export const GlassBookmarkSaveButton = forwardRef<HTMLButtonElement, GlassBookmarkSaveButtonProps>(
  function GlassBookmarkSaveButton({ label = "Save", savedLabel = "Saved", defaultSaved = false,
    onClick, className, ...props }, ref) {
    const [saved, setSaved] = useState(defaultSaved);
    return (
      <button ref={ref} type="button" aria-pressed={saved} data-slot="bookmark-save-button"
        data-glass-host="" data-glass-tempo="quick" onClick={event => {
          setSaved(previous => !previous);
          onClick?.(event);
        }}
        className={cn("relative isolate inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg border px-3.5 text-sm font-medium text-neutral-950 shadow-sm backdrop-blur-md dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:cursor-not-allowed disabled:opacity-50",
          saved ? "border-amber-600/50 bg-amber-100/90 dark:bg-amber-950/90" : "border-slate-500/40 bg-slate-50/90 dark:bg-slate-800/90", className)}
        {...props}>
        <GlassLayer material="clear" tint={saved ? 0.46 : 0.27} blur={0.7} optics={saved ? amber : clear}
          pulse={saved} pull={false} />
        <Bookmark aria-hidden size={17} strokeWidth={2} className={cn("relative shrink-0 transition-[fill,transform] duration-200 motion-reduce:transition-none",
          saved ? "scale-110 fill-amber-500" : "fill-transparent")} />
        <span className="relative grid">
          <span aria-hidden={saved} className={cn(labelLayer, saved ? "opacity-0" : "opacity-100")}>{label}</span>
          <span aria-hidden={!saved} className={cn(labelLayer, saved ? "opacity-100" : "opacity-0")}>{savedLabel}</span>
        </span>
      </button>
    );
  },
);
export default GlassBookmarkSaveButton;
