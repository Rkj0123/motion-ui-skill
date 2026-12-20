"use client";
import type { ReactNode } from "react";
import { useScroll } from "motion/react";
import { SmoothScroll as SourceScroll } from "@/components/craft/smooth-scroll";
import { NavigationReadout } from "./lanes/navigation/readout";
export function SmoothScroll({ children }: { children: ReactNode }) {
  const { scrollYProgress } = useScroll();
  return <SourceScroll><NavigationReadout value={scrollYProgress}/>{children}</SourceScroll>;
}
export { SmoothScroll as GlassSmoothScroll };
export default SmoothScroll;
