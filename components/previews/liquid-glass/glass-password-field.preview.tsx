"use client";

import React from "react";
import { GlassPasswordField as PasswordField } from "../../liquid-glass/glass-password-field";

export function GlassPasswordFieldPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <PasswordField label="Password" />
      </div>
    </div>
  );
}
