"use client";

import { InkStampDocumentCard } from "@/components/liquid-glass/glass-ink-stamp-document";

export function GlassInkStampDocumentCardPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <InkStampDocumentCard className="min-w-0 max-w-full" />
    </div>
  );
}