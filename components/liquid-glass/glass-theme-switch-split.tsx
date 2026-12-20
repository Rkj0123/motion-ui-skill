"use client";
import { GlassThemeSwitch, type GlassThemeSwitchProps } from "./glass-theme-switch";
export type GlassThemeSwitchSplitProps = GlassThemeSwitchProps;

export function GlassThemeSwitchSplit({variant="split", ...props}: GlassThemeSwitchSplitProps) {
  return <GlassThemeSwitch variant={variant} {...props} />;
}
export type { Theme, ThemeSwitchVariant, ThemeSwitchProps } from "./glass-theme-switch";
export { GlassThemeSwitchSplit as ThemeSwitch, GlassThemeSwitchSplit as default };
