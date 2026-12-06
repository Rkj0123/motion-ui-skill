"use client";

import { useState } from "react";
import { Switch } from "@/components/liquid-glass/controls/Switch";

export function GlassSwitchPreview() {
  const [notifications, setNotifications] = useState(true);
  const [focusMode, setFocusMode] = useState(false);

  return (
    <div className="flex w-full min-w-0 justify-center px-4 py-4">
      <div className="flex w-full min-w-0 max-w-sm flex-col gap-4 rounded-2xl border border-black/10 bg-[#dedfe2]/80 p-5 dark:border-white/10 dark:bg-[#17181c]/80">
        <Switch
          label="Notifications"
          description="Banners and sounds"
          checked={notifications}
          onChange={setNotifications}
        />
        <Switch
          label="Focus mode"
          description="Silence alerts while working"
          color="#30d158"
          checked={focusMode}
          onChange={setFocusMode}
        />
      </div>
    </div>
  );
}

export default GlassSwitchPreview;
