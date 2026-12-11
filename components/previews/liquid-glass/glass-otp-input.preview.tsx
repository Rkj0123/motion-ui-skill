"use client";

import { useState } from "react";
import { GlassOTPInput, type GlassOTPStatus } from "../../liquid-glass/glass-otp-input";

export function GlassOTPInputPreview() {
  const [status, setStatus] = useState<GlassOTPStatus>("idle");
  return (
    <div className="mx-auto w-full min-w-0 max-w-sm rounded-3xl bg-background p-4 text-foreground">
      <GlassOTPInput label="Verification code" hint="Enter 123456 to verify." status={status}
        successMessage="Code verified." errorMessage="Incorrect code. Try again."
        onChange={() => setStatus("idle")} onComplete={code => setStatus(code === "123456" ? "success" : "error")} />
    </div>
  );
}
