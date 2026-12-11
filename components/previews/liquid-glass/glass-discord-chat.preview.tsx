"use client";

import { GlassDiscordChat as DiscordChatCard } from "@/components/liquid-glass/glass-discord-chat";

export function GlassDiscordChatPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <DiscordChatCard className="min-w-0 max-w-full" />
    </div>
  );
}

export default GlassDiscordChatPreview;
