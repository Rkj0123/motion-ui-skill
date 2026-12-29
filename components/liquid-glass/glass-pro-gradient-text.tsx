"use client";

import { InkFacet } from "@/components/liquid-glass/lanes/typography/ink-facet";
import * as React from "react";
import { motion, useReducedMotion, useInView, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

export interface ProGradientTextProps
  extends Omit<HTMLMotionProps<"h2">,"children"> {
  children?: React.ReactNode;
  colors?: string[];
  duration?: number;
  className?: string;
}

export function ProGradientText({
  children = "Engineered for Velocity",
  colors = ["#ff5941", "#d34699", "#8b5cf6", "#3b82f6", "#10b981", "#ff5941"],
  duration = 6,
  className,
  ...props
}: ProGradientTextProps) {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLHeadingElement>(null);
  const visible = useInView(ref);
  const flow = !reduce && visible;
  const gradientString = `linear-gradient(90deg, ${colors.join(", ")})`;

  return (
    <motion.h2 ref={ref} data-motion-ink-site="relative"
      className={cn(
        "font-bold text-3xl md:text-5xl tracking-tight bg-clip-text text-transparent bg-[length:300%_auto]",
        className
      )}
      style={{
        backgroundImage: gradientString,
      }}
      animate={{
        backgroundPosition: flow ? ["0% center", "100% center"] : "0% center",
      }}
      transition={{
        duration: flow ? duration : 0,
        repeat: flow ? Infinity : 0,
        ease: "linear",
      }}
      {...props}
    ><InkFacet part="pigment-capillary" cut="rail" response={colors.join('|')} />
      {children}
    </motion.h2>
  );
}

export { ProGradientText as GlassProGradientText };
export type GlassProGradientTextProps = import("react").ComponentProps<typeof ProGradientText>;
