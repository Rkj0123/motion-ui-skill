"use client";

import { ArrowRight, Play, Plus } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass/glass-button";

const COLS = 13;
const ROWS = 7;

const fade = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
};

export function GlassButtonPreview() {
  return (
    <div className="relative isolate flex min-h-[260px] w-full min-w-0 max-w-xl flex-col items-center justify-center gap-5 px-3 py-4">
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
        <span className="absolute top-1/2 left-1/2 size-24 -translate-x-16 -translate-y-12 rounded-full bg-sky-500/80" />
        <span className="absolute top-1/2 left-1/2 size-20 translate-x-4 -translate-y-8 rounded-full bg-orange-500/80" />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3">
        <GlassButton
          size="xl"
          tint={0}
          icon={<Play className="fill-current" />}
          iconPosition="start"
        >
          Play
        </GlassButton>
        <GlassButton
          size="lg"
          material="tinted"
          className="bg-blue-600 text-white"
          icon={<ArrowRight />}
        >
          Continue
        </GlassButton>
        <GlassButton
          size="lg"
          material="tinted"
          aria-label="Add"
          className="w-12 bg-amber-500 !px-0 text-neutral-950"
        >
          <Plus />
        </GlassButton>
      </div>
    </div>
  );
}

export default GlassButtonPreview;
