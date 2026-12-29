"use client";

import { GlassOtpUnderlineInput as OtpUnderlineInput } from "../../liquid-glass/glass-otp-underline-input";

export function GlassOtpUnderlineInputPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-6 min-w-0 max-w-full w-full">
      <OtpUnderlineInput className="min-w-0 max-w-full" />
    </div>
  );
}