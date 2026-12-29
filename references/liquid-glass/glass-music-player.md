---
title: "Glass Music Player"
verb: "Play"
category: "liquid-glass"
description: "The transport key tints during playback while the artwork and progress fill keep separate glass edges."
documentation: "references/liquid-glass/glass-music-player.md"
license: "MIT"
---

# Glass Music Player

The transport key tints during playback while the artwork and progress fill keep separate glass edges.

## Install

```sh
npx motion-ui-skill add glass-music-player
```

## Usage

```tsx
import { GlassMusicPlayer, type GlassMusicPlayerProps } from "@/components/liquid-glass/glass-music-player";

export function MediaPreview(props: GlassMusicPlayerProps) {
  return <GlassMusicPlayer {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Music Player](../craft/music-player.md).
