"use client";

import { GlassForgotPasswordForm as ForgotPasswordForm } from "../../liquid-glass/glass-forgot-password-form";

export function GlassForgotPasswordFormPreview() {
  return (
    <div className="flex items-center justify-center p-6">
      <ForgotPasswordForm />
    </div>
  );
}