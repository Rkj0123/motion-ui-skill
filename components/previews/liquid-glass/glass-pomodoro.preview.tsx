"use client";

import { PomodoroWidget } from "@/components/liquid-glass/glass-pomodoro";

export function GlassPomodoroWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <PomodoroWidget />
    </div>
  );
}