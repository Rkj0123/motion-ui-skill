"use client";
import { GlassButtonVariant, MetallicButton, StatefulButton } from "../../liquid-glass/glass-button-variant";

export function GlassButtonVariantPreview() {
  return <div className="relative isolate flex min-h-36 w-full min-w-0 flex-wrap items-center justify-center gap-3 bg-slate-100 p-3 dark:bg-slate-900">
    <span aria-hidden className="absolute inset-x-0 top-1/2 h-1 bg-cyan-600/65" />
    <GlassButtonVariant ripple>Run build</GlassButtonVariant><MetallicButton>Inspect</MetallicButton>
    <StatefulButton state="success">Saved</StatefulButton>
  </div>;
}
export default GlassButtonVariantPreview;
