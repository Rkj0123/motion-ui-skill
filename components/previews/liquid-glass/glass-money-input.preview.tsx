"use client";

import React from "react";
import { GlassMoneyInput as MoneyInput } from "../../liquid-glass/glass-money-input";

export function GlassMoneyInputPreview() {
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <MoneyInput label="Budget" />
      </div>
    </div>
  );
}
