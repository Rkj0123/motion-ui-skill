"use client";

import { PressureFace } from "./lanes/buttons/pressure-face";

import React from 'react';
import { Zap } from 'lucide-react';
import { cn } from "@/lib/utils";

export interface NeonEdgeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  speed?: number;
  glow?: boolean;
}

export const NeonEdgeButton: React.FC<NeonEdgeButtonProps> = ({
  children = 'Deploy preview',
  speed = 1,
  glow = true,
  className,
  ...props
}) => {
  const duration = `${3 / speed}s`;

  return (
    <button data-glass-host="" data-glass-tempo="quick"
      type="button"
      className={cn(
        'focus-ring group relative inline-flex min-h-11 items-center justify-center overflow-hidden rounded-[10px] p-[1px] text-sm font-medium text-[#FAFAFA] transition-all cursor-pointer active:scale-[0.98]',
        glow && 'shadow-[0_0_24px_-10px_rgba(255,255,255,0.4)]',
        className
      )}
      {...props}
    >
      <PressureFace material="clear" tint={.83} resting={{ bendMode: "bezel", tintColor: "#282346", bendDepth: .49, rimShine: .57 }} depressed={{ rimShine: .89, dispersion: .8 }} />
      <style>{`
        @keyframes motion-ui-neon-rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .motion-ui-neon-beam { animation: none !important; opacity: 0.4 !important; }
        }
      `}</style>

      {/* Dynamic Animated Border Beam */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[200%] overflow-hidden"
      >
        <span
          className="motion-ui-neon-beam absolute inset-0 block"
          style={{
            background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 280deg, rgba(255,255,255,0.85) 340deg, transparent 360deg)',
            animation: `motion-ui-neon-rotate ${duration} linear infinite`,
          }}
        />
      </span>

      {/* Button Interior Surface */}
      <span className="relative z-10 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-[9px] bg-[#050505] px-5 py-2.5 transition-colors group-hover:bg-[#0B0B0B]">
        <Zap className="h-4 w-4 text-[#E5E5E5] transition-transform duration-300 group-hover:scale-110" />
        <span className="select-none">{children}</span>
      </span>
    </button>
  );
};


export { NeonEdgeButton as GlassNeonEdgeButton };
export type GlassNeonEdgeButtonProps = NeonEdgeButtonProps;
export default NeonEdgeButton;
