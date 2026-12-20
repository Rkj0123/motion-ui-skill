"use client";

import React from "react";
import { ActivityFeed as ActivityFeed } from "@/components/liquid-glass/glass-activity-feed";

export function GlassActivityFeedPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ActivityFeed events={[{ id: "deploy", type: "deploy", status: "success", title: "Preview deployed", timestamp: "Just now", description: "The latest component changes are ready." }]} />
      </div>
    </div>
  );
}
