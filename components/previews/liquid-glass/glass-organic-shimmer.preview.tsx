"use client";

import { GlassOrganicShimmer } from "@/components/liquid-glass/glass-organic-shimmer";

export function GlassOrganicShimmerPreview() {
  return <GlassOrganicShimmer className="w-full min-w-0 max-w-sm" duration={2.2}>
    <div className="space-y-4"><div className="text-sm font-medium">Developing a print</div>
      <div aria-hidden="true" className="h-12 rounded-lg" style={{ background: "repeating-linear-gradient(104deg,#264553 0 8px,#8fb7ac 9px 17px,#e6d5b2 18px 32px)" }}/></div>
  </GlassOrganicShimmer>;
}
