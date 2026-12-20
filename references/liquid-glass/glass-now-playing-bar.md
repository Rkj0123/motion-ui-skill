---
title: "Glass Now Playing Bar"
verb: "Play"
category: "liquid-glass"
description: "Play changes the transport lens and the progress bevel stays attached to the authored fill width."
documentation: "references/liquid-glass/glass-now-playing-bar.md"
license: "MIT"
---

# Glass Now Playing Bar

Play changes the transport lens and the progress bevel stays attached to the authored fill width.

## Install

```sh
npx motion-ui-skill add glass-now-playing-bar
```

## Usage

```tsx
import { GlassNowPlayingBar, type GlassNowPlayingBarProps } from "@/components/liquid-glass/glass-now-playing-bar";

export function MediaPreview(props: GlassNowPlayingBarProps) {
  return <GlassNowPlayingBar {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Now Playing Bar](../craft/now-playing-bar.md).
