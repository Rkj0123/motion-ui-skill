"use client";

import {
  Download,
  Ellipsis,
  FolderInput,
  Heart,
  Share2,
  Trash2,
} from "lucide-react";
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from "@/components/liquid-glass/glass-menu";

const COLS = 13;
const ROWS = 9;

const fade = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
};

export function GlassMenuPreview() {
  return (
    <div className="relative isolate flex min-h-[296px] w-full min-w-0 max-w-xl items-start justify-center px-3 pt-5 pb-24">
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

      <GlassMenu>
        <GlassMenuTrigger aria-label="More" className="w-12 px-0">
          <Ellipsis />
        </GlassMenuTrigger>
        <GlassMenuContent align="center">
          <GlassMenuItem>
            <Heart />
            Save to library
          </GlassMenuItem>
          <GlassMenuItem>
            <Share2 />
            Share
          </GlassMenuItem>
          <GlassMenuItem>
            <Download />
            Download
          </GlassMenuItem>
          <GlassMenuSub>
            <GlassMenuSubTrigger>
              <FolderInput />
              Move to
            </GlassMenuSubTrigger>
            <GlassMenuSubContent>
              <GlassMenuItem>Favourites</GlassMenuItem>
              <GlassMenuItem>Archive</GlassMenuItem>
              <GlassMenuItem>New folder…</GlassMenuItem>
            </GlassMenuSubContent>
          </GlassMenuSub>
          <GlassMenuSeparator />
          <GlassMenuItem destructive>
            <Trash2 />
            Delete
          </GlassMenuItem>
        </GlassMenuContent>
      </GlassMenu>
    </div>
  );
}

export default GlassMenuPreview;
