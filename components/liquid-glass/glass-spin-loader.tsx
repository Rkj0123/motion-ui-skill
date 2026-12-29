"use client";

import { FeedbackFace } from "./lanes/feedback/feedback-material";
import type { LucideIcon } from "lucide-react";
import { Loader } from "lucide-react";

import { cn } from "@/lib/cn";

export type GlassSpinLoaderSize = "sm" | "md" | "lg";

export type GlassSpinLoaderProps = Readonly<{
  size?: GlassSpinLoaderSize;
  icon?: LucideIcon;
  label?: string;
  className?: string;
  iconClassName?: string;
}>;

const SIZE: Record<GlassSpinLoaderSize, number> = {
  sm: 18,
  md: 24,
  lg: 32,
};

export function GlassSpinLoader({
  size = "md",
  icon: Icon = Loader,
  label = "Loading",
  className,
  iconClassName,
}: GlassSpinLoaderProps) {
  const iconSize = SIZE[size];

  return (
    <div data-feedback-optic="lens" data-glass-host=""
      data-slot="spin-loader"
      data-size={size}
      className={cn("inline-flex items-center justify-center", className)}
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      <FeedbackFace kind="lens" />
      <Icon data-feedback-optic="ink"
        size={iconSize}
        strokeWidth={2}
        className={cn(
          "animate-spin text-neutral-900 motion-reduce:animate-none",
          iconClassName,
        )}
        aria-hidden
      />
    </div>
  );
}

export default GlassSpinLoader;
