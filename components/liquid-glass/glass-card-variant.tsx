"use client";

import { useState } from "react";
import { Card, type CardProps } from "@/components/motion/card";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";
import { GlassLayer } from "./glass-layer";

export type GlassCardVariantProps = CardProps;

export function GlassCardVariant({ children, open, defaultOpen = false, onOpenChange, details, ...props }: GlassCardVariantProps) {
  const [internal, setInternal] = useState(defaultOpen);
  const expanded = !!details && (open ?? internal);
  const reduced = useMotionPreference();
  return <Card {...props} open={expanded} details={details} onOpenChange={next => {
    if (open === undefined) setInternal(next);
    onOpenChange?.(next);
  }}>
    {children}
    <span aria-hidden="true" data-card-spine={expanded ? "unfolded" : "bound"} data-glass-host=""
      className="pointer-events-none absolute bottom-3 left-1.5 top-3 z-[1] rounded-full border border-white/40 bg-[#88b6bc]/25 shadow-[inset_1px_0_2px_#ffffff99]"
      style={{ width: expanded ? 6 : 3, transition: reduced ? "none" : "width 220ms ease-out" }}>
      <GlassLayer backdrop="article, [role='dialog']" tint={expanded ? .16 : .04} blur={expanded ? 2 : .45} swell={false} pull={false}
        optics={{ bendMode: "bezel", refraction: expanded ? 2.2 : 1.45, bendDepth: .94, tintColor: "#7eafbe", zoom: expanded ? 1.16 : 1.04, rimShine: .85, shadow: .12, dispersion: .23 }}/>
    </span>
  </Card>;
}
