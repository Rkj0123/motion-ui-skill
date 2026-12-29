"use client";

import { motion, useReducedMotion } from "motion/react";
import { createContext, useCallback, useContext, useId, useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GlassLens } from "./glass-lens";
import { tabKey } from "./lanes/navigation/keys";
import { NavigationMaterial } from "./lanes/navigation/material";

type Variant = "pill" | "underline" | "segment";
type TabState = { value: string; choose: (value: string) => void; id: string; variant: Variant };
const Context = createContext<TabState | null>(null);
function useTabs() {
  const tabs = useContext(Context);
  if (!tabs) throw new Error("Tabs parts must be used inside <GlassTabsVariant>.");
  return tabs;
}
type TabsProps = {
  defaultValue?: string; value?: string; onValueChange?: (value: string) => void;
  variant?: Variant; children: ReactNode; className?: string;
};

export function GlassTabsVariant({ defaultValue, value, onValueChange, variant = "pill", children, className }: TabsProps) {
  const [local, setLocal] = useState(defaultValue ?? "");
  const id = useId(), selected = value ?? local;
  const choose = useCallback((next: string) => {
    if (value === undefined) setLocal(next);
    onValueChange?.(next);
  }, [value, onValueChange]);
  const ctx = useMemo(() => ({ value: selected, choose, id, variant }), [selected, choose, id, variant]);
  return <Context.Provider value={ctx}><motion.div layoutRoot className={className}>{children}</motion.div></Context.Provider>;
}
export { GlassTabsVariant as Tabs };
const tracks = {
  pill: "gap-1 rounded-full bg-card/80 p-1",
  segment: "gap-0 rounded-lg bg-muted/75 p-0.5",
  underline: "gap-1 border-b border-border",
};
export function TabsList({ children, className }: { children: ReactNode; className?: string }) {
  const { variant, value } = useTabs();
  return <div role="tablist" data-glass-host="" onKeyDown={tabKey}
    className={cn("relative isolate inline-flex max-w-full flex-wrap items-center", tracks[variant], className)}>
    {variant !== "underline" && <GlassLens value={value}/>}
    {children}
  </div>;
}

export function TabsTrigger({ value, children, className, indicatorClassName, disabled }: {
  value: string; children: ReactNode; className?: string; indicatorClassName?: string; disabled?: boolean;
}) {
  const tabs = useTabs(), reduce = useReducedMotion(), selected = tabs.value === value;
  const underline = tabs.variant === "underline", radius = tabs.variant === "pill" ? "rounded-full" : "rounded-md";
  return <button type="button" role="tab" aria-selected={selected} disabled={disabled}
    id={`${tabs.id}-tab-${encodeURIComponent(value)}`} aria-controls={`${tabs.id}-panel-${encodeURIComponent(value)}`} tabIndex={selected || !tabs.value ? 0 : -1}
    onClick={() => tabs.choose(value)} className={cn("relative isolate inline-flex items-center justify-center text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-45",
      underline ? "min-h-[44px] px-3 pb-2.5 pt-1" : "px-3.5 py-1.5", !underline && radius,
      selected ? (underline ? "text-foreground" : "text-primary-foreground [[data-glass-traveling]_&]:text-foreground") : "text-muted-foreground hover:text-foreground", className)}>
    {selected && (underline
      ? <motion.span aria-hidden data-glass-host="" data-nav-optic="edge" layoutId={tabs.id} layout="position"
          transition={reduce ? { duration: 0 } : { type:"spring", stiffness:170, damping:24, mass:1.2 }}
          className={cn("absolute -bottom-px inset-x-0 h-0.5 rounded-full bg-primary", indicatorClassName)}><NavigationMaterial kind="edge" tinted /></motion.span>
      : <span aria-hidden data-glass-highlight="" data-nav-optic="selection"
          className={cn("absolute inset-0 bg-primary shadow-sm [[data-glass-moving]_&]:opacity-0", radius, indicatorClassName)} />)}
    <span className="relative z-20">{children}</span>
  </button>;
}

export function TabsContent({ value, children, className }: { value: string; children: ReactNode; className?: string }) {
  const tabs = useTabs(), reduce = useReducedMotion(), tabId = `${tabs.id}-tab-${encodeURIComponent(value)}`;
  return tabs.value === value
    ? <motion.div key={value} role="tabpanel" id={`${tabs.id}-panel-${encodeURIComponent(value)}`} aria-labelledby={tabId} initial={{opacity:0,y:reduce?0:4}}
      animate={{opacity:1,y:0}} transition={{duration:reduce?0:.18}} className={cn("mt-4",className)}>{children}</motion.div>
    : <div role="tabpanel" id={`${tabs.id}-panel-${encodeURIComponent(value)}`} aria-labelledby={tabId} hidden className={className}>{children}</div>;
}
export default GlassTabsVariant;
