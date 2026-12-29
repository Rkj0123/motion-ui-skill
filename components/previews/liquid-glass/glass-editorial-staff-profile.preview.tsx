"use client";

import { EditorialStaffProfileCard } from "@/components/liquid-glass/glass-editorial-staff-profile";

export function GlassEditorialStaffProfileCardPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <EditorialStaffProfileCard className="min-w-0 max-w-full" />
    </div>
  );
}