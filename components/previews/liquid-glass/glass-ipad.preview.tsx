"use client";

import { GlassIpad as IpadMockupCard } from "@/components/liquid-glass/glass-ipad";

export function GlassIpadPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <IpadMockupCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassIpadPreview;
