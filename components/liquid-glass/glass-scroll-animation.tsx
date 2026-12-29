"use client";
import { SmoothScroll as SourceScroll, useSmoothScroll, type SmoothScrollProps } from "@/components/motion/smooth-scroll";
import { NavigationReadout } from "./lanes/navigation/readout";
export { useSmoothScroll };
export type { ScrollTarget, ScrollToOptions, SmoothScrollProps, SmoothScrollApi } from "@/components/motion/smooth-scroll";
function Progress({ contained }: { contained: boolean }) {
  return <NavigationReadout value={useSmoothScroll().progress} contained={contained} />;
}
export function SmoothScroll({ children, root = true, ...props }: SmoothScrollProps) {
  return <SourceScroll {...props} root={root}><Progress contained={!root}/>{children}</SourceScroll>;
}
export { SmoothScroll as GlassScrollAnimation };
export default SmoothScroll;
