"use client";

import React from "react";
import { GlassGravityParticleBurst } from "../../liquid-glass/glass-gravity-particle-burst";

export function GlassGravityParticleBurstPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassGravityParticleBurst />
      </div>
    </div>
  );
}

export default GlassGravityParticleBurstPreview;
