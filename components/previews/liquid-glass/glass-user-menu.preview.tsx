"use client";

import { UserMenuDropdown } from "@/components/liquid-glass/glass-user-menu";

export function UserMenuDropdownDemo() {
  return (
    <div className="flex items-center justify-center p-6">
      <UserMenuDropdown />
    </div>
  );
}
export { UserMenuDropdownDemo as GlassUserMenuPreview };
export default UserMenuDropdownDemo;
