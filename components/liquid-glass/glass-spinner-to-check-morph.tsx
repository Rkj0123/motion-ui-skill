"use client";

import { FeedbackFace } from "./lanes/feedback/feedback-material";
import { useMotionPreference } from "../../lib/hooks/use-motion-preference";
import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { SPRING_BOUNCE } from "@/lib/ease";

export interface GlassSpinnerToCheckMorphProps {
  status?: "loading" | "success" | "idle";
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function GlassSpinnerToCheckMorph({
  status = "loading",
  size = 40,
  strokeWidth = 3.5,
  className,
}: GlassSpinnerToCheckMorphProps) {
  const reduced = useMotionPreference();
  const center = size / 2;
  const radius = center - strokeWidth;
  const circumference = 2 * Math.PI * radius;

  return (
    <div data-feedback-optic="lens" data-glass-host=""
      className={cn("relative inline-flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      role="status" aria-label={status}
    >
      <FeedbackFace kind="lens" signal={status} />
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible"
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-neutral-200 dark:text-neutral-800"
        />

        {status === "loading" && (
          <motion.circle data-feedback-optic="ink"
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={circumference * 0.75}
            strokeLinecap="round"
            className="text-indigo-600 dark:text-indigo-400 origin-center"
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        )}

        {status === "success" && (
          <>
            <motion.circle data-feedback-optic="ink"
              cx={center}
              cy={center}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-emerald-500"
              initial={reduced ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            />
            <motion.path data-feedback-optic="ink"
              d={`M ${center - radius * 0.45} ${center} L ${center - radius * 0.1} ${center + radius * 0.35} L ${center + radius * 0.5} ${center - radius * 0.35}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-emerald-500"
              initial={reduced ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            />
          </>
        )}
      </svg>
    </div>
  );
}

export default GlassSpinnerToCheckMorph;
