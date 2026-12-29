"use client";
import { GlassFollowButton } from "../../liquid-glass/glass-follow-button";

export function GlassFollowButtonPreview() {
  return <div className="relative isolate grid min-h-36 w-full min-w-0 place-items-center rounded-2xl bg-indigo-50 p-3 dark:bg-[#222337]">
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-20 w-36 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-[3px] border-indigo-500/75" />
    <span aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-11 w-24 -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-[3px] border-violet-500/85" />
    <GlassFollowButton />
  </div>;
}
export default GlassFollowButtonPreview;
