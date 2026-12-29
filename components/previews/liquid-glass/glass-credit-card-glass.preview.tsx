"use client";

import { CreditCardGlass } from "@/components/liquid-glass/glass-credit-card-glass";

export function GlassCreditCardGlassPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <CreditCardGlass className="min-w-0 max-w-full" />
    </div>
  );
}