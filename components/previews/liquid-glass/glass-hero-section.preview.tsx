"use client";

import React from "react";
import { HeroSection as HeroSection } from "@/components/liquid-glass/glass-hero-section";

export function GlassHeroSectionPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <HeroSection />
      </div>
    </div>
  );
}
