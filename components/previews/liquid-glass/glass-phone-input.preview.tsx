"use client";

import { GlassPhoneInput as PhoneInput, type CountryCode } from "../../liquid-glass/glass-phone-input";
import { useState } from "react";

export function GlassPhoneInputPreview() {
  const [phone, setPhone] = useState("");

  return (
    <div className="max-w-xs p-8">
      <PhoneInput
        value={phone}
        onChange={(val, country) => setPhone(val)}
        placeholder="(555) 000-0000"
      />
    </div>
  );
}