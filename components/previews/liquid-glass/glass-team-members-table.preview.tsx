"use client";

import { TeamMembersTable } from "../../liquid-glass/glass-team-members-table";

export function GlassTeamMembersTablePreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <TeamMembersTable className="min-w-0 max-w-full" />
    </div>
  );
}