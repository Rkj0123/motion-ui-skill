"use client";

import {
  Archive,
  ArrowLeft,
  BellOff,
  Clock,
  Ellipsis,
  Flag,
  MailOpen,
  Tag,
  Trash2,
} from "lucide-react";
import { GlassButtonGroup, GlassButtonGroupItem } from "@/components/liquid-glass/glass-button-group";
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuTrigger,
} from "@/components/liquid-glass/glass-menu";

const COLS = 13;
const ROWS = 7;

const fade = (col: number, row: number) => {
  const distance = Math.hypot(
    (col - (COLS - 1) / 2) / (COLS / 2),
    (row - (ROWS - 1) / 2) / (ROWS / 2),
  );
  return Math.min(1, Math.max(0, (1 - distance) / 0.45));
};

export function GlassButtonGroupPreview() {
  return (
    <div className="@container relative isolate flex min-h-[260px] w-full min-w-0 max-w-xl items-start justify-center px-3 pt-10 pb-24">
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

      <GlassButtonGroup aria-label="Message" className="max-w-full flex-wrap justify-center">
        <GlassButtonGroup className="bg-neutral-900 text-white">
          <GlassButtonGroupItem reveal="Back">
            <ArrowLeft />
          </GlassButtonGroupItem>
        </GlassButtonGroup>

        <GlassButtonGroup>
          <GlassButtonGroupItem
            reveal="Archive"
            className="@min-[440px]:[--glass-open:1]"
          >
            <Archive />
          </GlassButtonGroupItem>
          <GlassButtonGroupItem
            reveal="Report"
            className="@min-[440px]:[--glass-open:1]"
          >
            <Flag />
          </GlassButtonGroupItem>
        </GlassButtonGroup>

        <GlassButtonGroup material="clear">
          <GlassButtonGroupItem reveal="Snooze">
            <Clock />
          </GlassButtonGroupItem>
        </GlassButtonGroup>

        <GlassMenu>
          <GlassButtonGroup>
            <GlassMenuTrigger asChild>
              <GlassButtonGroupItem aria-label="More" className="px-0">
                <Ellipsis />
              </GlassButtonGroupItem>
            </GlassMenuTrigger>
          </GlassButtonGroup>
          <GlassMenuContent align="end">
            <GlassMenuItem>
              <MailOpen />
              Mark as read
            </GlassMenuItem>
            <GlassMenuItem>
              <Tag />
              Add label
            </GlassMenuItem>
            <GlassMenuItem>
              <BellOff />
              Mute thread
            </GlassMenuItem>
            <GlassMenuSeparator />
            <GlassMenuItem destructive>
              <Trash2 />
              Delete
            </GlassMenuItem>
          </GlassMenuContent>
        </GlassMenu>
      </GlassButtonGroup>
    </div>
  );
}

export default GlassButtonGroupPreview;
