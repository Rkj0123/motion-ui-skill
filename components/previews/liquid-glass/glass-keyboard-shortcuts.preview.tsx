"use client";

import { KeyboardShortcutsCard } from "@/components/liquid-glass/glass-keyboard-shortcuts";

export function GlassKeyboardShortcutsPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <KeyboardShortcutsCard className="min-w-0 max-w-full" />
    </div>
  );
}