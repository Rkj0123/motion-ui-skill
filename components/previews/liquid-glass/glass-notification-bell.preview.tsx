"use client";

import React from "react";
import { GlassNotificationBell } from "../../liquid-glass/glass-notification-bell";

export function GlassNotificationBellPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <GlassNotificationBell />
      </div>
    </div>
  );
}

export default GlassNotificationBellPreview;
