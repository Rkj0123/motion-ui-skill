"use client";

import { Folder, LayoutGrid, Users, Zap } from "lucide-react";
import { useState } from "react";
import {
  GlassSearch,
  type GlassSearchLayer,
} from "@/components/liquid-glass/glass-search";

const files = [
  "Design tokens.json",
  "Launch checklist.pdf",
  "Q4 roadmap.md",
  "Release notes.md",
  "Shader study.tsx",
];

const layers: GlassSearchLayer[] = [
  {
    value: "apps",
    label: "Apps",
    icon: <LayoutGrid />,
    items: [
      { value: "calendar", label: "Calendar", keywords: ["schedule"] },
      { value: "maps", label: "Maps" },
      { value: "notes", label: "Notes" },
      { value: "reminders", label: "Reminders", keywords: ["tasks"] },
      { value: "terminal", label: "Terminal", keywords: ["shell"] },
    ],
  },
  {
    value: "files",
    label: "Files",
    icon: <Folder />,
    search: (query, signal) =>
      new Promise((resolve) => {
        const id = setTimeout(
          () =>
            resolve(
              files
                .filter((name) =>
                  name.toLowerCase().includes(query.toLowerCase()),
                )
                .map((name) => ({
                  value: name,
                  label: name,
                  description: "Documents",
                })),
            ),
          400,
        );
        signal.addEventListener("abort", () => clearTimeout(id));
      }),
  },
  {
    value: "people",
    label: "People",
    icon: <Users />,
    items: [
      { value: "amina", label: "Amina Patel", description: "Design Systems" },
      { value: "bilal", label: "Bilal Gürşen", description: "Graphics" },
      { value: "claire", label: "Claire Moreau", description: "Frontend" },
    ],
  },
  {
    value: "actions",
    label: "Actions",
    icon: <Zap />,
    items: [
      { value: "new-note", label: "New note", keywords: ["create", "write"] },
      { value: "theme", label: "Toggle theme", keywords: ["dark", "light"] },
      { value: "export", label: "Export bundle", keywords: ["build"] },
    ],
  },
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

export function GlassSearchPreview() {
  const [opened, setOpened] = useState<string | null>(null);

  return (
    <div className="relative isolate flex min-h-[260px] w-full min-w-0 max-w-xl items-start justify-center px-3 pt-12 pb-8">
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

      <GlassSearch
        label="Search"
        placeholder={opened ? `Opened ${opened}. Search again` : "Search"}
        layers={layers}
        limit={3}
        className="w-full max-w-md"
        onAction={(item) => setOpened(item.label)}
      />
    </div>
  );
}

export default GlassSearchPreview;
