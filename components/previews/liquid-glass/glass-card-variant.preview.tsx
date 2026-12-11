"use client";
import { GlassCardVariant } from "@/components/liquid-glass/glass-card-variant";
export function GlassCardVariantPreview() {
  return <div className="w-full min-w-0 max-w-sm"><GlassCardVariant title="Field notes" description="Three ridgelines, one afternoon." status="Updated today" meta="North Coast"
    details={<p>At the highest point, the wind moved the grass before it reached the trail.</p>}/></div>;
}
