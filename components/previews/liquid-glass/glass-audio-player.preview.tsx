"use client";

import { GlassAudioPlayer as AudioPlayer } from "@/components/liquid-glass/glass-audio-player";

export function GlassAudioPlayerPreview() {
  return (
    <div className="p-8 flex justify-center">
      <AudioPlayer
        title="Midnight City Serenade"
        artist="Synthetic Dreams"
        durationSeconds={195}
      />
    </div>
  );
}

export default GlassAudioPlayerPreview;
