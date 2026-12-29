"use client";

import { VoiceAssistantWidget } from "@/components/liquid-glass/glass-voice-assistant";

export function GlassVoiceAssistantWidgetPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <VoiceAssistantWidget />
    </div>
  );
}