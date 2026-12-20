---
title: "Glass Music Playlist"
verb: "Queue"
category: "liquid-glass"
description: "Selecting a track tints its row and clears the previously active one."
documentation: "references/liquid-glass/glass-music-playlist.md"
license: "MIT"
---

# Glass Music Playlist

Selecting a track tints its row and clears the previously active one.

## Install

```sh
npx motion-ui-skill add glass-music-playlist
```

## Usage

```tsx
import { GlassMusicPlaylist, type GlassMusicPlaylistProps } from "@/components/liquid-glass/glass-music-playlist";

export function MediaPreview(props: GlassMusicPlaylistProps) {
  return <GlassMusicPlaylist {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Music Playlist](../craft/music-playlist.md).
