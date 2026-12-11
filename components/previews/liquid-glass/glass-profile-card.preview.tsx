"use client";

import React from "react";
import { GlassProfileCard as ProfileCard } from "@/components/liquid-glass/glass-profile-card";

export function GlassProfileCardPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ProfileCard />
      </div>
    </div>
  );
}

export default GlassProfileCardPreview;
