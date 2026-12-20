"use client";

import { InkFacet } from "@/components/liquid-glass/lanes/typography/ink-facet";
import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/ease";

export interface TextsRevealProps
  extends React.HTMLAttributes<HTMLDivElement> {
  text?: string;
  stagger?: number;
  className?: string;
}

export function TextsReveal({
  text = "Crafting high fidelity motion systems and intelligent AI agent surfaces.",
  stagger = 0.04,
  className,
  ...props
}: TextsRevealProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <div
      className={cn(
        "flex flex-wrap gap-x-2 gap-y-1 text-2xl md:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100",
        className
      )}
      {...props}
    >
      {words.map((word, i) => (
        <span data-motion-ink-site="relative" key={i} className="inline-block overflow-hidden pb-1">{i === 0 && <InkFacet part="first-word-stop" cut="rail" response={text} />}
          <motion.span
            initial={reduce ? false : { y: "100%", opacity: 0, filter: "blur(4px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            transition={{
              duration: reduce ? 0 : 0.5,
              delay: reduce ? 0 : i * stagger,
              ease: EASE_OUT,
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </div>
  );
}

export { TextsReveal as GlassTextsReveal };
export type GlassTextsRevealProps = import("react").ComponentProps<typeof TextsReveal>;
