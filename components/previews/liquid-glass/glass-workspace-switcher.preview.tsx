"use client";

import { WorkspaceSwitcherDropdown } from "@/components/liquid-glass/glass-workspace-switcher";

export function WorkspaceSwitcherDropdownDemo() {
  return (
    <div className="flex items-center justify-center p-6">
      <WorkspaceSwitcherDropdown />
    </div>
  );
}
export { WorkspaceSwitcherDropdownDemo as GlassWorkspaceSwitcherPreview };
export default WorkspaceSwitcherDropdownDemo;
