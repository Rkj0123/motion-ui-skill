"use client";

import { InkFacet } from "@/components/liquid-glass/lanes/typography/ink-facet";
import { forwardRef, type ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/cn";
import { Quote } from "lucide-react";

export type DropCapEditorialCardProps = Readonly<
  {
    dropCap?: string;
    body?: string;
    author?: string;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Drop Cap Editorial component — styled with Tailwind CSS.
export const DropCapEditorialCard = forwardRef<
  HTMLDivElement,
  DropCapEditorialCardProps
>(
  (
    {
      className,
      dropCap = "D",
      body = "Design systems thrive when typography, spacing, and imagery share one visual language. Every card should feel intentional.",
      author = "Editorial team",
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      data-slot="drop-cap-editorial-card"
      className={cn(
        "w-full max-w-64 border border-neutral-100 bg-white p-5 font-sans",
        className,
      )}
      {...props}
    >
      <Quote size={20} className="mb-3 text-neutral-300" />
      <p className="text-sm leading-relaxed text-neutral-700">
        <span data-motion-ink-site="relative" className="float-left mt-0.5 mr-2 flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-900 font-serif text-2xl font-light text-white"><InkFacet part="initial-seal" cut="seal" response={dropCap} />
          {dropCap}
        </span>
        {body}
      </p>
      <p className="mt-4 text-[11px] font-semibold tracking-wide text-neutral-400 uppercase">
        {author}
      </p>
    </div>
  ),
);

DropCapEditorialCard.displayName = "DropCapEditorialCard";

export { DropCapEditorialCard as GlassDropCapEditorial };
export type GlassDropCapEditorialProps = import("react").ComponentProps<typeof DropCapEditorialCard>;
