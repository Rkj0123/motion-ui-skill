'use client';
import { MotionConfig as NavMotionConfig } from "motion/react";

import { NavigationMaterial } from "./lanes/navigation/material";


import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from "motion/react";
import { X } from 'lucide-react';
import { cn } from "@/lib/utils";
import { motionTransitions } from "@/lib/motion-tokens";

export interface MorphingDialogProps {
  id?: string;
  trigger: (open: () => void) => React.ReactNode;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export const MorphingDialog: React.FC<MorphingDialogProps> = ({
  id: suppliedId,
  trigger,
  title,
  subtitle,
  children,
  className,
}) => {
  const uid = React.useId();
  const id = suppliedId ?? uid;
  const panelRef = React.useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    const controls = () => [...(panelRef.current?.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),[tabindex="0"]') ?? [])];
    (controls()[0] ?? panelRef.current)?.focus();
    const keys = (event: KeyboardEvent) => {
      if (event.key === "Escape") { event.preventDefault(); setIsOpen(false); }
      if (event.key !== "Tab") return;
      const list = controls(), first = list[0], last = list.at(-1);
      if (!first) { event.preventDefault(); panelRef.current?.focus(); }
      else if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", keys);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", keys); if (previous?.isConnected) previous.focus(); };
  }, [isOpen]);

  return (
    <NavMotionConfig reducedMotion="user"><>
      <div data-glass-host="" data-nav-optic="anchor" className="inline-block"><NavigationMaterial kind="anchor" engaged={isOpen} signal={isOpen} />
        {trigger(() => setIsOpen(true))}
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={motionTransitions.easeSoft}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-md"
            />

            {/* Expanded Morphing Surface */}
            <motion.div data-glass-host="" data-nav-optic="panel"
              ref={panelRef} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1}
              layoutId={id}
              transition={motionTransitions.springMorph}
              className={cn(
                'relative w-full max-w-lg rounded-2xl border border-[#1F1F1F] bg-[#0E0E0E] p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.6)] z-10 overflow-hidden',
                className
              )}
            ><NavigationMaterial kind="panel" engaged={isOpen} signal={id} />
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <motion.h3
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="text-lg sm:text-xl font-semibold text-[#FAFAFA] tracking-tight"
                  >
                    {title}
                  </motion.h3>
                  {subtitle && (
                    <motion.p
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="text-xs sm:text-sm text-[#A1A1A1] mt-1"
                    >
                      {subtitle}
                    </motion.p>
                  )}
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-[#525252] hover:text-[#FAFAFA] hover:bg-[#141414] transition-colors focus-ring cursor-pointer"
                  aria-label="Close dialog"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="mt-4"
              >
                {children}
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </></NavMotionConfig>
  );
};

export { MorphingDialog as GlassMorphingDialog };
export default MorphingDialog;
