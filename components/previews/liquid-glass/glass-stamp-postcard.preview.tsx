"use client";

import { GlassStampPostcard as StampPostcardCard } from "@/components/liquid-glass/glass-stamp-postcard";

export function GlassStampPostcardPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <StampPostcardCard />
    </div>
  );
}

export default GlassStampPostcardPreview;
