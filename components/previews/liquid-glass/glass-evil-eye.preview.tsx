"use client";

import React from "react";
import { EvilEye as EvilEye } from "@/components/liquid-glass/glass-evil-eye";

export function GlassEvilEyePreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <EvilEye />
      </div>
    </div>
  );
}
