"use client";

import { AlarmClock, Moon, Sunrise } from "lucide-react";
import { useState } from "react";
import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "@/components/liquid-glass/glass-popover";

const times = [
  { id: "hour", label: "In an hour", Icon: AlarmClock },
  { id: "tonight", label: "Tonight at 8", Icon: Moon },
  { id: "tomorrow", label: "Tomorrow morning", Icon: Sunrise },
];

const COLS = 13;
const ROWS = 7;

const fade = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
};

export function GlassPopoverPreview() {
  const [picked, setPicked] = useState<string | null>(null);

  return (
    <div className="relative isolate flex min-h-[260px] w-full min-w-0 max-w-xl items-center justify-center px-3 py-4">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-clip"
      >
        <div className="absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            <span
              key={i}
              className="relative size-10"
              style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}
            >
              <span className="absolute inset-x-0 top-0 h-px bg-black/15 dark:bg-white/15" />
              <span className="absolute inset-y-0 left-0 w-px bg-black/15 dark:bg-white/15" />
            </span>
          ))}
        </div>
      </div>

      <GlassPopover>
        <GlassPopoverTrigger>
          <AlarmClock />
          {times.find((t) => t.id === picked)?.label ?? "Remind me"}
        </GlassPopoverTrigger>
        <GlassPopoverContent>
          <GlassPopoverTitle>Remind me</GlassPopoverTitle>
          <GlassPopoverDescription>
            We will send one notification, then leave you alone.
          </GlassPopoverDescription>
          <div className="flex flex-col gap-1.5">
            {times.map(({ id, label, Icon }) => (
              <GlassPopoverClose
                key={id}
                className="justify-start px-4"
                onClick={() => setPicked(id)}
              >
                <Icon />
                {label}
              </GlassPopoverClose>
            ))}
          </div>
        </GlassPopoverContent>
      </GlassPopover>
    </div>
  );
}

export default GlassPopoverPreview;
