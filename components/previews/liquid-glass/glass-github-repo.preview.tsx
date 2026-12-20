"use client";

import { GlassGithubRepo as GitHubRepoCard } from "@/components/liquid-glass/glass-github-repo";

export function GlassGithubRepoPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <GitHubRepoCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassGithubRepoPreview;
