"use client";

import { LayoutGrid, List, Rows3 } from "lucide-react";
import { useState } from "react";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";

const layouts = {
  list: { blocks: 4, columns: "grid-cols-1", block: "h-6" },
  grid: { blocks: 6, columns: "grid-cols-3", block: "h-14" },
  rows: { blocks: 2, columns: "grid-cols-1", block: "h-14" },
};

const COLS = 13;
const ROWS = 7;

const fade = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
};

export function GlassTabsPreview() {
  const [layout, setLayout] = useState<keyof typeof layouts>("grid");
  const { blocks, columns, block } = layouts[layout];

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
      </div>

      <div
        aria-hidden
        className={`grid h-[120px] w-full max-w-72 content-start gap-2 ${columns}`}
      >
        {Array.from({ length: blocks }, (_, i) => (
          <span
            key={i}
            className={`rounded-lg bg-black/10 dark:bg-white/10 ${block}`}
          />
        ))}
      </div>

      <GlassTabs<keyof typeof layouts>
        aria-label="Layout"
        size="md"
        value={layout}
        onValueChange={setLayout}
        options={[
          { value: "list", label: "List", icon: <List /> },
          { value: "grid", label: "Grid", icon: <LayoutGrid /> },
          { value: "rows", label: "Rows", icon: <Rows3 /> },
        ]}
      />
    </div>
  );
}

export default GlassTabsPreview;
