"use client";

import { forwardRef, useId, useState } from "react";
import { motion } from "motion/react";
import type { HydrationWidgetProps } from "@/components/widgets/hydration-widget";
import { cn } from "@/lib/cn";
import { useMotionPreference } from "@/lib/hooks/use-motion-preference";

export type GlassHydrationProps = HydrationWidgetProps;

export const GlassHydration = forwardRef<HTMLButtonElement, GlassHydrationProps>(function GlassHydration({
  glasses: initial = 5, goal = 8, label = "glasses", onClick, className, ...props
}, ref) {
  const [count, setCount] = useState(initial);
  const cap = Math.max(1, goal), fill = Math.max(0, Math.min(1, count / cap));
  const y = 113 - 88 * fill;
  const reduced = useMotionPreference();
  const id = "bottle-" + useId().replace(/[^\w-]/g, "");
  const transition = reduced ? { duration: 0 } : { type: "spring" as const, stiffness: 190, damping: 18 };
  return <button {...props} type={props.type ?? "button"} ref={ref} data-slot="hydration-widget" data-glass-hydration={count} aria-label={props["aria-label"] ?? "Log a glass of water"}
    onClick={event => { onClick?.(event); if (!event.defaultPrevented) setCount(n => n >= cap ? 0 : n + 1); }}
    className={cn("flex h-60 w-36 max-w-full flex-col items-center rounded-[2rem] border border-border bg-card px-5 py-4 text-card-foreground shadow-sm disabled:opacity-50", className)}>
    <span className="block w-full text-left"><span className="text-3xl font-light tabular-nums">{count}</span><span className="ml-1 text-sm text-muted-foreground">/{goal}</span><span className="block text-xs text-muted-foreground">{label}</span></span>
    <svg viewBox="0 0 72 126" className="mt-2 min-h-0 w-20 max-w-full flex-1" aria-hidden="true">
      <defs>
        <clipPath id={id+"-body"}><rect x="11" y="18" width="50" height="96" rx="20"/></clipPath>
        <clipPath id={id+"-wet"}><motion.rect x="10" width="54" height="110" initial={false} animate={{ y }} transition={transition}/></clipPath>
        <linearGradient id={id+"-water"}><stop stopColor="#248fbd"/><stop offset=".23" stopColor="#64d8df"/><stop offset=".65" stopColor="#209ec2"/><stop offset="1" stopColor="#146c9d"/></linearGradient>
        <linearGradient id={id+"-wall"}><stop stopColor="#9ed4dd" stopOpacity=".65"/><stop offset=".12" stopColor="white" stopOpacity=".65"/><stop offset=".27" stopColor="#d3f5f2" stopOpacity=".10"/><stop offset=".78" stopColor="#d3f5f2" stopOpacity=".08"/><stop offset="1" stopColor="#477b8a" stopOpacity=".7"/></linearGradient>
        <g id={id+"-marks"} fill="none" stroke="#347d84" strokeWidth="1.4">{[0,1,2,3,4,5,6,7].map(i=><path key={i} d={`M16 ${29+i*10}h${i%2 ? 4 : 7}`}/>)}</g>
      </defs>
      <rect x="27" y="7" width="18" height="15" rx="4" fill={`url(#${id}-wall)`} stroke="#75a8ad"/>
      <g clipPath={`url(#${id}-body)`}>
        <rect x="11" y="18" width="50" height="96" fill="#abd9df" fillOpacity=".17"/><use href={`#${id}-marks`} opacity=".55"/>
        <motion.g data-liquid-level={fill} initial={false} animate={{ y }} transition={transition}>
          <path d="M10 0Q36 6 62 0V120H10Z" fill={`url(#${id}-water)`} />
          {fill > 0 && <ellipse cx="36" cy="1.2" rx="25" ry="3.1" fill="#b4fbeb" stroke="#50bdc4" strokeWidth=".7"/>}
        </motion.g>
        <g clipPath={`url(#${id}-wet)`}><use href={`#${id}-marks`} transform="translate(2.9 .8) scale(1.055 1)" opacity=".55"/></g>
        <rect x="11" y="18" width="50" height="96" fill={`url(#${id}-wall)`}/>
        <path d="M18 35V83" stroke="white" strokeOpacity=".63" strokeWidth="1.5" strokeLinecap="round"/>
      </g>
      <rect x="11" y="18" width="50" height="96" rx="20" fill="none" stroke="#699ba4" strokeWidth="1.3"/>
    </svg>
  </button>;
});
