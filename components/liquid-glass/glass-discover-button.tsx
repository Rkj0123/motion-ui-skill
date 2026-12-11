"use client";

import { PressureFace } from "./lanes/buttons/pressure-face";

import { ArrowRight } from "lucide-react";
import type { MouseEventHandler } from "react";
import { cn } from "@/lib/utils";
import "../craft/discover-button.css";

export interface DiscoverButtonProps {
  label?: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  className?: string;
}

export function DiscoverButton({
  label = "Discover Components",
  href,
  onClick,
  className,
}: DiscoverButtonProps) {
  const buttonFace = (
    <>
      <span className="obsidian-discover-button__fill" aria-hidden="true" />
      <span className="obsidian-discover-button__icon" aria-hidden="true">
        <ArrowRight size={25} strokeWidth={2.25} />
      </span>
      <span className="obsidian-discover-button__text">{label}</span>
    </>
  );

  if (href) {
    return (
      <a data-glass-host="" data-glass-tempo="quick" className={cn("obsidian-discover-button", className)} href={href}>
        <PressureFace material="clear" tint={.8} resting={{ bendMode: "bezel", tintColor: "#372b50", bendDepth: .6, rimShine: .65 }} depressed={{ rimShine: .94, bendDepth: .34 }} />
        {buttonFace}
      </a>
    );
  }

  return (
    <button data-glass-host="" data-glass-tempo="quick" className={cn("obsidian-discover-button", className)} type="button" onClick={onClick}>
      <PressureFace material="clear" tint={.8} resting={{ bendMode: "bezel", tintColor: "#372b50", bendDepth: .6, rimShine: .65 }} depressed={{ rimShine: .94, bendDepth: .34 }} />
      {buttonFace}
    </button>
  );
}



export { DiscoverButton as GlassDiscoverButton };
export type GlassDiscoverButtonProps = DiscoverButtonProps;
export default DiscoverButton;
