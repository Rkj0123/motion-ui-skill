"use client";
import { GlassDeleteButton } from "../../liquid-glass/glass-delete-button";
export function GlassDeleteButtonPreview() {
  return <div className="relative isolate grid min-h-48 w-full min-w-0 place-items-center rounded-xl bg-slate-100 px-1 dark:bg-slate-900">
    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[53%] h-1 bg-indigo-500/50" />
    <GlassDeleteButton  />
  </div>;
}
export default GlassDeleteButtonPreview;
