"use client";

import { Check, Copy } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { SPRING_SWAP } from "../../lib/ease";
import { useHaptic } from "../../lib/hooks/use-haptic";
import { useMotionPreference } from "../../lib/hooks/use-motion-preference";
import { cn } from "../../lib/utils";
import type { CopyButtonProps } from "../motion/copy-button";
import { actionOptics, actionSurface } from "./actions/action-material";
import { GlassLayer } from "./glass-layer";

export type GlassCopyButtonProps = CopyButtonProps;

export function GlassCopyButton({
  textToCopy, label = "Copy", copiedLabel = "Copied!", showText = false,
  timeout = 2000, className, ...props
}: GlassCopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const request = useRef(0);
  const reduced = useMotionPreference();
  const haptic = useHaptic();

  useEffect(() => () => {
    request.current++;
    clearTimeout(timer.current);
  }, []);

  async function copy(event: MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    const current = ++request.current;
    if (!navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(textToCopy);
    } catch {
      return;
    }
    if (current !== request.current) return;
    setCopied(true);
    haptic("success");
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), timeout);
  }

  return (
    <motion.button type="button" onClick={copy} aria-label={copied ? copiedLabel : label}
      {...props} data-glass-host="" data-glass-tempo="quick"
      className={cn(actionSurface, "rounded-xl", showText ? "px-3.5" : "size-11 p-0",
        copied ? "bg-teal-800" : "bg-slate-700", className)}>
      <GlassLayer material="clear" tint={copied ? .67 : .71} optics={{...actionOptics, tintColor: copied ? "#064945" : "#223347", refraction: 1.65, dispersion: .3}} pulse={copied} swell={!reduced} pull={false} />
      <span aria-hidden className="relative grid size-4 place-items-center">
        <motion.span className="absolute" initial={false}
          animate={{ opacity: copied ? 0 : 1, y: copied && !reduced ? -3 : 0 }}
          transition={reduced ? { duration: 0 } : SPRING_SWAP}><Copy size={16} /></motion.span>
        <motion.span className="absolute" initial={false}
          animate={{ opacity: copied ? 1 : 0, scale: copied || reduced ? 1 : 0.65 }}
          transition={reduced ? { duration: 0 } : SPRING_SWAP}><Check size={17} /></motion.span>
      </span>
      {showText && <span aria-hidden className="relative grid">
        <span className="invisible col-start-1 row-start-1">{label}</span>
        <span className="invisible col-start-1 row-start-1">{copiedLabel}</span>
        <span className="col-start-1 row-start-1">{copied ? copiedLabel : label}</span>
      </span>}
    </motion.button>
  );
}

export default GlassCopyButton;
