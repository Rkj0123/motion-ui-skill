"use client";

import { GlassSeparator } from "@/components/liquid-glass/glass-separator";
export function GlassSeparatorPreview() {
  return <section aria-label="Survey coordinates" className="w-full min-w-0 max-w-sm rounded-2xl border border-border bg-card p-4 text-card-foreground">
    <h3 className="font-serif text-xl">River crossing</h3><GlassSeparator className="my-3" decorative={false}/>
    <div className="flex h-9 items-center gap-4 text-sm">
      <span><small className="block text-muted-foreground">Elevation</small>420 m</span>
      <GlassSeparator orientation="vertical"/>
      <span><small className="block text-muted-foreground">Distance</small>2.6 km</span>
    </div>
  </section>;
}
export default GlassSeparatorPreview;
