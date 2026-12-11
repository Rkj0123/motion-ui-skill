"use client";
import { GlassThemeSwitch, type GlassThemeSwitchProps } from "./glass-theme-switch";
export type GlassThemeSwitchEclipseProps = GlassThemeSwitchProps;

export function GlassThemeSwitchEclipse({variant="eclipse", ...props}: GlassThemeSwitchEclipseProps) {
  return <GlassThemeSwitch variant={variant} {...props} />;
}
export type { Theme, ThemeSwitchVariant, ThemeSwitchProps } from "./glass-theme-switch";
export { GlassThemeSwitchEclipse as ThemeSwitch, GlassThemeSwitchEclipse as default };
