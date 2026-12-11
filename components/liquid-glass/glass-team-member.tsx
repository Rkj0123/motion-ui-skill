"use client";

import { MediaOptic } from "./lanes/media/optic";
import React, { forwardRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { Github } from "@/icons/brands/github";
import { Mail } from "lucide-react";

export const TeamMemberCard = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className = "", ...props }, ref) => (
  <div data-media-surface="window"
    ref={ref}
    className={cn(
      "group relative h-72 w-56 cursor-pointer overflow-hidden rounded-2xl",
      className,
    )}
    {...props}
  >
    <MediaOptic finish="window" lens />
    <Image
      src="/profile-picture.png"
      alt="Team member"
      fill
      sizes="224px"
      className="object-cover transition-transform duration-700 group-hover:scale-110"
    />
    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

    <div className="absolute top-3 right-3 flex translate-y-1 gap-1.5 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
      <button data-media-surface="key" type="button" className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/30 bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/30">
        <MediaOptic finish="key" />
        <Github size={13} />
      </button>
      <button data-media-surface="key" type="button" className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-white/30 bg-white/20 text-white backdrop-blur-md transition-colors hover:bg-white/30">
        <MediaOptic finish="key" />
        <Mail size={13} />
      </button>
    </div>

    <div className="absolute right-0 bottom-0 left-0 p-4">
      <p className="mb-1 font-mono text-[10px] tracking-widest text-white/50 uppercase">
        Lead Engineer
      </p>
      <h3 className="text-lg leading-tight font-semibold text-white">
        Alex Morgan
      </h3>
      <p className="mt-1.5 translate-y-2 text-xs leading-relaxed text-white/60 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        Building design tools that developers love. Previously at Stripe.
      </p>
    </div>
  </div>
));
TeamMemberCard.displayName = "TeamMemberCard";

export const GlassTeamMember = TeamMemberCard;
export type GlassTeamMemberProps = React.ComponentPropsWithRef<typeof TeamMemberCard>;
export default GlassTeamMember;
