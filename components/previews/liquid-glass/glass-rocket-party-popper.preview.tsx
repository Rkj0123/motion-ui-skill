"use client";

import React from "react";
import { GlassRocketPartyPopper } from "../../liquid-glass/glass-rocket-party-popper";

export function GlassRocketPartyPopperPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassRocketPartyPopper />
      </div>
    </div>
  );
}

export default GlassRocketPartyPopperPreview;
