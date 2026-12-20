"use client";

import { GlassTeamMember as TeamMemberCard } from "@/components/liquid-glass/glass-team-member";

export function GlassTeamMemberPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <TeamMemberCard />
    </div>
  );
}

export default GlassTeamMemberPreview;
