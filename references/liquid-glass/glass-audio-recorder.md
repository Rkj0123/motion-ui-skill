---
title: "Glass Audio Recorder"
verb: "Record"
category: "liquid-glass"
description: "Recording colors the waveform window and recording key together. Pausing clears their tint."
documentation: "references/liquid-glass/glass-audio-recorder.md"
license: "MIT"
---

# Glass Audio Recorder

Recording colors the waveform window and recording key together. Pausing clears their tint.

## Install

```sh
npx motion-ui-skill add glass-audio-recorder
```

## Usage

```tsx
import { GlassAudioRecorder, type GlassAudioRecorderProps } from "@/components/liquid-glass/glass-audio-recorder";

export function MediaPreview(props: GlassAudioRecorderProps) {
  return <GlassAudioRecorder {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Audio Recorder](../craft/audio-recorder.md).
