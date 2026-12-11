"use client";

import { useId } from "react";
import { GlassPasswordInput } from "../../liquid-glass/glass-password-input";

export function GlassPasswordInputPreview() {
  const id = useId();
  return (
    <div className="mx-auto grid w-full min-w-0 max-w-xs gap-2 rounded-3xl bg-background p-4 text-foreground">
      <label htmlFor={id} className="text-sm font-medium">Create a password</label>
      <GlassPasswordInput id={id} autoComplete="new-password" placeholder="Enter a password" />
    </div>
  );
}
