"use client";

import React from "react";
import { GlassBillingToggle as BillingToggle } from "../../liquid-glass/glass-billing-toggle";

export function GlassBillingTogglePreview() {
  const [billing, setBilling] = React.useState("monthly");
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <BillingToggle value={billing} onValueChange={setBilling} />
      </div>
    </div>
  );
}
