"use client";
import { GlassThemeSwitch, type GlassThemeSwitchProps } from "./glass-theme-switch";
export type GlassThemeSwitchRiseProps = GlassThemeSwitchProps;

export function GlassThemeSwitchRise({variant="rise", ...props}: GlassThemeSwitchRiseProps) {
  return <GlassThemeSwitch variant={variant} {...props} />;
}
export type { Theme, ThemeSwitchVariant, ThemeSwitchProps } from "./glass-theme-switch";
export { GlassThemeSwitchRise as ThemeSwitch, GlassThemeSwitchRise as default };
