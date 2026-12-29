"use client";

import { GlassPasswordFieldInput as PasswordFieldInput } from "../../liquid-glass/glass-password-field-input";

export function GlassPasswordFieldInputPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <PasswordFieldInput />
    </div>
  );
}