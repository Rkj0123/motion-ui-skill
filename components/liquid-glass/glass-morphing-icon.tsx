'use client';

import { PressureFace } from "./lanes/buttons/pressure-face";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export interface MorphingIconProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  from: React.ReactNode;
  to: React.ReactNode;
  active?: boolean;
  duration?: number;
  size?: number;
}

export function MorphingIcon({
  from,
  to,
  active = false,
  duration = 0.3,
  size = 20,
  className,
  ...props
}: MorphingIconProps) {
  const reduce = useReducedMotion();
  return (
    <div data-glass-host="" data-glass-tempo="quick"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center rounded-full",
        className,
      )}
      style={{
        width: size,
        height: size,
      }}
      {...props}
    >
      <PressureFace material="clear" tint={.4} resting={{ bendMode: "bezel", tintColor: active ? "#b0d1bc" : "#c3cfdf", bendDepth: active ? .76 : .42, rimShine: active ? .91 : .53 }} />
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={false}
        animate={{
          opacity: active ? 0 : 1,
          scale: reduce ? 1 : active ? 0.65 : 1,
          rotate: reduce ? 0 : active ? -90 : 0,
        }}
        transition={{
          duration: reduce ? 0 : duration,
          ease: [0.4, 0, 0.2, 1],
        }}
        aria-hidden={active}
      >
        {from}
      </motion.div>

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        initial={false}
        animate={{
          opacity: active ? 1 : 0,
          scale: reduce ? 1 : active ? 1 : 0.65,
          rotate: reduce ? 0 : active ? 0 : 90,
        }}
        transition={{
          duration: reduce ? 0 : duration,
          ease: [0.4, 0, 0.2, 1],
        }}
        aria-hidden={!active}
      >
        {to}
      </motion.div>
    </div>
  );
}



export { MorphingIcon as GlassMorphingIcon };
export type GlassMorphingIconProps = MorphingIconProps;
export default MorphingIcon;
