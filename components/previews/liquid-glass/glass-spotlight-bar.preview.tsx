"use client";

import { SpotlightBar } from "@/components/liquid-glass/glass-spotlight-bar";

export function SpotlightBarDemo() {
  return (
    <div className="flex items-center justify-center p-6">
      <SpotlightBar />
    </div>
  );
}
export { SpotlightBarDemo as GlassSpotlightBarPreview };
export default SpotlightBarDemo;
