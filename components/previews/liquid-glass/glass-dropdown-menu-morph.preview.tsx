"use client";

import { DropdownMenuMorph } from "@/components/liquid-glass/glass-dropdown-menu-morph";

export function DropdownMenuMorphDemo() {
  return (
    <div className="flex items-center justify-center p-12 min-h-[300px] min-w-0 max-w-full w-full">
      <DropdownMenuMorph className="min-w-0 max-w-full" />
    </div>
  );
}
export { DropdownMenuMorphDemo as GlassDropdownMenuMorphPreview };
export default DropdownMenuMorphDemo;
