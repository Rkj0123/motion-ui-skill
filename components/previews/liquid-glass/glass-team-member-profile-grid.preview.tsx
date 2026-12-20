"use client";

import { TeamMemberProfileGrid } from "@/components/liquid-glass/glass-team-member-profile-grid";

export function GlassTeamMemberProfileGridPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <TeamMemberProfileGrid />
    </div>
  );
}