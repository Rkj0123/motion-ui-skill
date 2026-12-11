"use client";

import React from "react";
import { BranchingSubmenu as BranchingSubmenu } from "@/components/liquid-glass/glass-branching-submenu";

export function BranchingSubmenuPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <BranchingSubmenu />
      </div>
    </div>
  );
}

export { BranchingSubmenuPreview as GlassBranchingSubmenuPreview };
export default BranchingSubmenuPreview;
