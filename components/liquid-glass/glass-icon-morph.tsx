"use client";

import type { ReactNode } from "react";
import {
  ChevronIcon as SourceChevron,
  IconMorph as SourceIcon,
  type ChevronIconProps,
  type IconMorphIconProps,
  type IconMorphName,
  type IconMorphProps,
} from "../motion/icon-morph";
import { GlassLayer } from "./glass-layer";

export type { ChevronIconProps, IconMorphIconProps, IconMorphName, IconMorphProps };
export type GlassIconMorphProps = IconMorphProps;

function GlassGlyph({ state, size, children }: { state: boolean; size: number; children: ReactNode }) {
  return (
    <span data-glass-host="" className="relative inline-grid shrink-0 place-items-center rounded-full bg-slate-100/60 align-middle dark:bg-slate-800/60"
      style={{ width: size, height: size }}>
      <GlassLayer material="clear" swell={false} pull={false} tint={state ? .48 : .27} optics={{
        bendMode: "bezel", bendDepth: state ? .76 : .43, rimShine: state ? .89 : .46,
        tintColor: state ? "#a6cfcb" : "#c4d0e0",
      }} />
      {children}
    </span>
  );
}

export function GlassIconMorph({ name, state = false, size = 24, ...props }: GlassIconMorphProps) {
  return <GlassGlyph size={size} state={state}><SourceIcon name={name} state={state} size={size} {...props} /></GlassGlyph>;
}

function glyph(name: IconMorphName) {
  return function NamedIcon(props: IconMorphIconProps) { return <GlassIconMorph name={name} {...props} />; };
}

export const MenuIcon = glyph("menu");
export const PlayPauseIcon = glyph("play");
export const PlusCheckIcon = glyph("plus");
export const CopyCheckIcon = glyph("copy");
export const SunMoonIcon = glyph("theme");
export const BellIcon = glyph("bell");
export const HeartIcon = glyph("heart");
export function ChevronIcon({ state = false, size = 24, ...props }: ChevronIconProps) {
  return <GlassGlyph size={size} state={state}><SourceChevron size={size} state={state} {...props} /></GlassGlyph>;
}
export { GlassIconMorph as IconMorph, GlassIconMorph as default };
