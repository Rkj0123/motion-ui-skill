"use client";

import React from "react";
import { ThemeSwitch as ThemeSwitch } from "../../liquid-glass/glass-theme-switch";

export function GlassThemeSwitchPreview() {
  const [theme, setTheme] = React.useState<"light" | "dark">("light");
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ThemeSwitch theme={theme} onThemeChange={setTheme} />
      </div>
    </div>
  );
}

export default GlassThemeSwitchPreview;
