"use client";

import { LayoutGroup, motion } from "motion/react";
import { useId, type ReactNode } from "react";
import { SPRING_LAYOUT } from "../../../../lib/ease";
import { useMotionPreference } from "../../../../lib/hooks/use-motion-preference";
import { CardFacet } from "./card-facet";

export function DateFacets({ children }: { children: ReactNode }) {
  return <LayoutGroup id={useId()}>{children}</LayoutGroup>;
}

export function DateFacet({ track = "day", tone = "ice" }: {
  track?: "day" | "time";
  tone?: "ice" | "tide";
}) {
  const reduced = useMotionPreference();
  return (
    <motion.span
      aria-hidden="true"
      data-date-facet={tone}
      layoutId={reduced ? undefined : track}
      transition={reduced ? { duration: 0 } : SPRING_LAYOUT}
    >
      <CardFacet cut="rim" pigment={tone} />
    </motion.span>
  );
}
