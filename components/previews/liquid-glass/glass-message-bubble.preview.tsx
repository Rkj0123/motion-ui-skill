"use client";

import { ChatPreview } from "@/components/previews/liquid-glass/agent-demos/chat-preview";

export function GlassMessageBubblePreview() {
  return (
    <ChatPreview
      reply="That message mounted once with a spring pop. Streaming updates only change its content, so the entrance does not replay."
      placeholder="Send a bubble…"
    />
  );
}
