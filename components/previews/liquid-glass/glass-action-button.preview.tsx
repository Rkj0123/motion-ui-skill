"use client";

import { RotateCcw } from "lucide-react";
import { useState } from "react";
import { GlassActionButton } from "@/components/liquid-glass/glass-action-button";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const BLUE = ["#0b3fb8", "#0a6cff", "#5aa9ff", "#d6e9ff"];
const COLS = 13;
const ROWS = 7;

const fade = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
};

export function GlassActionButtonPreview() {
  const [run, setRun] = useState(0);

  return (
    <div className="relative isolate flex min-h-[240px] w-full min-w-0 max-w-xl flex-col items-center justify-center gap-5 px-3 py-4">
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

      <GlassActionButton
        resetKey={run}
        size="lg"
        material="tinted"
        className="bg-[#0a6cff] text-white"
        pendingLabel="Deploying"
        successLabel="Deployed"
        onAction={() => wait(1200)}
        sweep={{ from: "center", colors: BLUE }}
      >
        Deploy
      </GlassActionButton>

      <button
        type="button"
        onClick={() => setRun((n) => n + 1)}
        className="flex cursor-pointer items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
      >
        <RotateCcw className="size-3.5" />
        Start over
      </button>
    </div>
  );
}

export default GlassActionButtonPreview;
