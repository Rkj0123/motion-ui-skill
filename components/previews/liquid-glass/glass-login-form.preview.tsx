"use client";

import { GlassLoginForm as LoginForm } from "../../liquid-glass/glass-login-form";

export function GlassLoginFormPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <LoginForm />
    </div>
  );
}