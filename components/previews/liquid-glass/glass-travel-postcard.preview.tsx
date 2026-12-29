"use client";

import { GlassTravelPostcard as TravelPostcardCard } from "@/components/liquid-glass/glass-travel-postcard";

export function GlassTravelPostcardPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <TravelPostcardCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassTravelPostcardPreview;
