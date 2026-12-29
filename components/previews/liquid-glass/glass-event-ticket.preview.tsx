"use client";

import { EventTicketCard } from "@/components/liquid-glass/glass-event-ticket";

export function GlassEventTicketCardPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <EventTicketCard className="min-w-0 max-w-full" />
    </div>
  );
}