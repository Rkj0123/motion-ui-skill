"use client";

import React from "react";
import GithubActivity from "../../liquid-glass/glass-github-activity";

export function GlassGithubActivityPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GithubActivity />
      </div>
    </div>
  );
}
