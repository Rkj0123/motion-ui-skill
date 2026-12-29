"use client";
import { useState } from "react";
import { GlassThemeToggle } from "../../liquid-glass/glass-theme-toggle";
export function GlassThemeTogglePreview() {
  const [appearance, setAppearance] = useState<"light" | "dark">("light");
  return <div data-theme={appearance} className={"relative isolate grid min-h-36 w-full min-w-0 place-items-center rounded-xl "+(appearance === "dark" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-900")}>
    <span aria-hidden className="absolute inset-x-0 top-[53%] h-1 bg-amber-500/65" />
    <GlassThemeToggle className="size-12 rounded-full" appearance={appearance} onAppearanceChange={setAppearance} />
  </div>;
}
export default GlassThemeTogglePreview;
