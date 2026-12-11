"use client";

import { GlassVPrism } from "@/components/liquid-glass/glass-v-prism";
import { DARK_PRESET } from "@/components/craft/v-prism-settings";

export function GlassVPrismPreview() {
  return <div className="w-full min-w-0 max-w-md space-y-2"><div className="h-48 overflow-hidden rounded-2xl">
    <GlassVPrism settings={DARK_PRESET} />
    </div><p className="text-xs text-muted-foreground">Drag the light beam, or focus the prism and use the arrow keys.</p></div>;
}
