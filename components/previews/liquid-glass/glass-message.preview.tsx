"use client";

import { ChatPreview } from "@/components/previews/liquid-glass/agent-demos/chat-preview";

export function GlassMessagePreview() {
  return (
    <ChatPreview
      showAvatars
      showMetadata
      assistantVariant="ghost"
      placeholder="Ask a follow-up…"
    />
  );
}
