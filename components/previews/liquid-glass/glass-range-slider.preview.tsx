"use client";

import { useState } from "react";
import { RangeSlider } from "@/components/liquid-glass/controls/RangeSlider";

export function GlassRangeSliderPreview() {
  const [brightness, setBrightness] = useState(60);
  const [volume, setVolume] = useState(40);

  return (
    <div className="flex w-full min-w-0 justify-center px-4 py-4">
      <div className="flex w-full min-w-0 max-w-sm flex-col gap-5 rounded-2xl border border-black/10 bg-[#dedfe2]/80 p-5 dark:border-white/10 dark:bg-[#17181c]/80">
        <RangeSlider
          label="Brightness"
          value={brightness}
          onChange={setBrightness}
          startIcon="moon"
          endIcon="sun"
          size="md"
        />
        <RangeSlider
          label="Volume"
          value={volume}
          onChange={setVolume}
          color="#30d158"
          size="md"
        />
      </div>
    </div>
  );
}

export default GlassRangeSliderPreview;
