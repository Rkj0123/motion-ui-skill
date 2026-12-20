"use client";

import { ActionSwapText } from "@/components/motion/action-swap";
import type { TextCascadeProps } from "@/components/motion/text-cascade";
import { InkFacet } from "./ink-facet";

export function GlassTextCascade({text,className}:TextCascadeProps) {
  return <span data-motion-ink-site="relative" className="inline-flex min-w-0">
    <InkFacet part="cascade-stop" cut="edge" response={text}/>
    <ActionSwapText value={text} animation="cascade" className={className}>{text}</ActionSwapText>
  </span>;
}
export { GlassTextCascade as TextCascade };
export type GlassTextCascadeProps = TextCascadeProps;
