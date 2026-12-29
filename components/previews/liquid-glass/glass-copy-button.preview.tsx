"use client";
import { GlassCopyButton } from "../../liquid-glass/glass-copy-button";

export function GlassCopyButtonPreview() {
  const command = "npm install motion";
  return <div className="relative isolate flex min-h-32 w-full min-w-0 max-w-sm flex-wrap content-center items-center justify-center gap-4 rounded-2xl bg-slate-100 p-3 dark:bg-slate-900">
    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[53%] h-1 bg-cyan-600/65" />
    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[58%] h-px bg-sky-700/70" />
    <code className="relative min-w-0 break-all rounded bg-slate-100 px-1.5 font-mono text-xs text-slate-800 dark:bg-slate-900 dark:text-slate-100">{command}</code>
    <GlassCopyButton textToCopy={command} showText />
  </div>;
}
export default GlassCopyButtonPreview;
