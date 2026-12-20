"use client";
import { useState } from "react";
import { GlassThemeSwitchEclipse } from "../../liquid-glass/glass-theme-switch-eclipse";
export function GlassThemeSwitchEclipsePreview() {
  const [theme,setTheme]=useState<"light" | "dark">("light");
  return <div data-theme={theme} className={"relative isolate grid min-h-36 w-full min-w-0 place-items-center rounded-xl "+(theme==="dark" ? "bg-slate-800 text-white" : "bg-slate-100 text-slate-900")}>
    <span aria-hidden className="absolute inset-x-0 top-[51%] h-1 bg-sky-500/60" />
    <GlassThemeSwitchEclipse theme={theme} onThemeChange={setTheme} />
  </div>;
}
export default GlassThemeSwitchEclipsePreview;
