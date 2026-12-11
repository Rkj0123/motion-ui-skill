"use client";

import React from "react";
import { GlassTimePicker as TimePicker } from "../../liquid-glass/glass-time-picker";

export function GlassTimePickerPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <TimePicker label="Meeting time" />
      </div>
    </div>
  );
}
