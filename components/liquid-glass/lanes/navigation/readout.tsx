"use client";

import { motion, type MotionValue, useTransform } from "motion/react";
import { NavigationMaterial } from "./material";

/** The bead reads the same normalized value as the scroller; it never consumes wheel or touch input. */
export function NavigationReadout({ value, contained = false }: { value: MotionValue<number>; contained?: boolean }) {
  const left = useTransform(value, progress => `calc(${Math.max(0, Math.min(1, progress))*100}% - ${Math.max(0, Math.min(1, progress))*16}px)`);
  return <div aria-hidden="true" className={contained ? "pointer-events-none sticky top-1 z-20 h-0" : "pointer-events-none fixed inset-x-2 top-1 z-40 h-0"}>
    <div className="relative mx-2 h-1 rounded-full bg-current/10">
      <motion.span data-glass-host="" data-nav-optic="edge" style={{ left }} className="absolute top-[-2px] h-2 w-4 rounded-full bg-current">
        <NavigationMaterial kind="edge" tinted />
      </motion.span>
    </div>
  </div>;
}
