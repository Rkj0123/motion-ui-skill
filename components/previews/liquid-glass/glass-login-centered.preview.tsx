"use client";

import React from "react";
import { LoginCentered as LoginCentered } from "@/components/liquid-glass/glass-login-centered";

export function GlassLoginCenteredPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <LoginCentered />
      </div>
    </div>
  );
}
