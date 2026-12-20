---
title: "Glass Audio Player"
verb: "Listen"
category: "liquid-glass"
description: "A tinted play lens marks playback while a beveled progress edge follows scrubbing."
documentation: "references/liquid-glass/glass-audio-player.md"
license: "MIT"
---

# Glass Audio Player

A tinted play lens marks playback while a beveled progress edge follows scrubbing.

## Install

```sh
npx motion-ui-skill add glass-audio-player
```

## Usage

```tsx
import { GlassAudioPlayer, type GlassAudioPlayerProps } from "@/components/liquid-glass/glass-audio-player";

export function MediaPreview(props: GlassAudioPlayerProps) {
  return <GlassAudioPlayer {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Audio Player](../motion/audio-player.md).
