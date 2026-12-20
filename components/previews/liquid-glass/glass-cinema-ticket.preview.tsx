"use client";

import { CinemaTicketCard } from "@/components/liquid-glass/glass-cinema-ticket";

export function GlassCinemaTicketCardPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <CinemaTicketCard className="min-w-0 max-w-full" />
    </div>
  );
}