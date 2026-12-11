"use client";

import { Inbox } from "lucide-react";
import { GlassEmpty, GlassEmptyHeader, GlassEmptyMedia, GlassEmptyTitle, GlassEmptyDescription } from "../../liquid-glass/glass-empty";

export function GlassEmptyPreview() {
  return (
    <GlassEmpty>
      <GlassEmptyHeader>
        <GlassEmptyMedia variant="icon"><Inbox aria-hidden /></GlassEmptyMedia>
        <GlassEmptyTitle>All caught up</GlassEmptyTitle>
        <GlassEmptyDescription>New messages will appear here.</GlassEmptyDescription>
      </GlassEmptyHeader>
    </GlassEmpty>
  );
}
export default GlassEmptyPreview;
