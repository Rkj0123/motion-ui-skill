"use client";

import { useState } from "react";
import { Checkbox } from "@/components/liquid-glass/controls/Checkbox";

export function GlassCheckboxPreview() {
  const [remember, setRemember] = useState(true);
  const [circle, setCircle] = useState(false);

  return (
    <div className="flex w-full min-w-0 justify-center px-4 py-4">
      <div className="flex w-full min-w-0 max-w-sm flex-col gap-4 rounded-2xl border border-black/10 bg-[#dedfe2]/80 p-5 dark:border-white/10 dark:bg-[#17181c]/80">
        <Checkbox
          label="Remember this device"
          checked={remember}
          onChange={setRemember}
        />
        <Checkbox
          label="Circle shape"
          shape="circle"
          color="#ff9f0a"
          checked={circle}
          onChange={setCircle}
        />
      </div>
    </div>
  );
}

export default GlassCheckboxPreview;
