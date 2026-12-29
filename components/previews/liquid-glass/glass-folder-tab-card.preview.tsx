"use client";

import { FolderTabCard } from "@/components/liquid-glass/glass-folder-tab-card";

export function GlassFolderTabCardPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <FolderTabCard className="min-w-0 max-w-full" />
    </div>
  );
}