---
title: "Glass Voice Note"
verb: "Listen"
category: "liquid-glass"
description: "Playback colors the primary lens, scrubbing stays on the waveform, and the time key keeps its own polished edge."
documentation: "references/liquid-glass/glass-voice-note.md"
license: "MIT"
---

# Glass Voice Note

Playback colors the primary lens, scrubbing stays on the waveform, and the time key keeps its own polished edge.

## Install

```sh
npx motion-ui-skill add glass-voice-note
```

## Usage

```tsx
import { GlassVoiceNote, type GlassVoiceNoteProps } from "@/components/liquid-glass/glass-voice-note";

export function MediaPreview(props: GlassVoiceNoteProps) {
  return <GlassVoiceNote {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Voice Note](../craft/voice-note.md).
