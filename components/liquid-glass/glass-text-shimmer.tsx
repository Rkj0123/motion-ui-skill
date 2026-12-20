"use client";

import { InkFacet } from "@/components/liquid-glass/lanes/typography/ink-facet";
import { cn } from "@/lib/utils";
import type { ElementType, ReactNode } from "react";
import {
  TEXT_SHIMMER_CLASS_NAME,
  TEXT_SHIMMER_KEYFRAMES,
  textShimmerStyle,
} from "@/lib/text-shimmer";

export interface TextShimmerProps {
  children: ReactNode;
  as?: ElementType;
  duration?: number;
  className?: string;
}

export function TextShimmer({ children, as: Comp = "span", duration = 2.5, className }: TextShimmerProps) {
  return (
    <>
      <style>
        {TEXT_SHIMMER_KEYFRAMES}
      </style>
      <Comp data-motion-ink-site="relative"
        style={textShimmerStyle(duration)}
        className={cn(
          "inline-block",
          TEXT_SHIMMER_CLASS_NAME,
          className,
        )}
      ><InkFacet part="shine-rail" cut="rail" response={duration} />
        {children}
      </Comp>
    </>
  );
}

export { TextShimmer as GlassTextShimmer };
export type GlassTextShimmerProps = import("react").ComponentProps<typeof TextShimmer>;
