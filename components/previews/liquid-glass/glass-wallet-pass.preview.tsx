"use client";

import { WalletPassCard } from "@/components/liquid-glass/glass-wallet-pass";

export function GlassWalletPassCardPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <WalletPassCard className="min-w-0 max-w-full" />
    </div>
  );
}