"use client";

import { CafeMenuBoardCard } from "@/components/liquid-glass/glass-cafe-menu-board";

export function GlassCafeMenuBoardPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <CafeMenuBoardCard className="min-w-0 max-w-full" />
    </div>
  );
}