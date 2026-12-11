"use client";

import { GlassAudioRecorder as AudioRecorderWidget } from "@/components/liquid-glass/glass-audio-recorder";

export function GlassAudioRecorderPreview() {
  return (
    <div className="flex w-full min-w-0 items-center justify-center bg-background p-2">
      <AudioRecorderWidget />
    </div>
  );
}

export default GlassAudioRecorderPreview;
