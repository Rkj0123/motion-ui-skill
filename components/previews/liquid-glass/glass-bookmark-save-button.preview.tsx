"use client";

import { GlassBookmarkSaveButton } from "../../liquid-glass/glass-bookmark-save-button";

export function GlassBookmarkSaveButtonPreview() {
  return (
    <div className="relative isolate grid min-h-32 w-full min-w-0 place-items-center rounded-xl bg-slate-100 dark:bg-slate-900">
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[47%] h-1 bg-amber-600/65" />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[57%] h-px bg-slate-500/65" />
      <GlassBookmarkSaveButton label="Save article" savedLabel="Article saved" />
    </div>
  );
}
export default GlassBookmarkSaveButtonPreview;
