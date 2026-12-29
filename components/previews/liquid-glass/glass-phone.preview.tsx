"use client";

import { GlassPhone as PhoneMockupCard } from "@/components/liquid-glass/glass-phone";

export function GlassPhonePreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <PhoneMockupCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassPhonePreview;
