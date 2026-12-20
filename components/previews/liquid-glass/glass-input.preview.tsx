"use client";

import { useState } from "react";
import { AtSign } from "lucide-react";
import { GlassInput } from "../../liquid-glass/glass-input";

export function GlassInputPreview() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  return <div className="mx-auto w-full min-w-0 max-w-xs">
    <GlassInput label="Recovery email" type="email" autoComplete="email" value={email}
      leftIcon={<AtSign aria-hidden="true" />} placeholder="you@example.com"
      onChange={setEmail} onBlur={() => setTouched(true)} success={valid}
      reserveErrorLine error={touched && email && !valid ? "Enter a complete email address." : undefined} />
  </div>;
}
