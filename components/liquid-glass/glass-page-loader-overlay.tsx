"use client";

import { FeedbackFace } from "./lanes/feedback/feedback-material";
import { Loader } from "lucide-react";

/** Full-screen white page loader (black spinner). */
export function GlassPageLoaderOverlay() {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-white"
      aria-live="polite"
      aria-busy="true"
      role="status"
      aria-label="Loading"
    >
      <span data-glass-host="" data-feedback-optic="lens" className="relative grid size-14 place-items-center rounded-full bg-sky-50"><FeedbackFace kind="lens" /><Loader data-feedback-optic="ink" size={28} color="#171717" className="animate-spin motion-reduce:animate-none" /></span>
    </div>
  );
}

export default GlassPageLoaderOverlay;
