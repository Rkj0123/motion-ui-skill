"use client";

import React from "react";
import { GlassPasswordStrength as PasswordStrength } from "../../liquid-glass/glass-password-strength";

export function GlassPasswordStrengthPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <PasswordStrength label="Create a password" />
      </div>
    </div>
  );
}
