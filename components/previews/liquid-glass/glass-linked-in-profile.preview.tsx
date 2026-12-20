"use client";

import { GlassLinkedInProfile as LinkedInProfileCard } from "@/components/liquid-glass/glass-linked-in-profile";

export function GlassLinkedInProfilePreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <LinkedInProfileCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassLinkedInProfilePreview;
