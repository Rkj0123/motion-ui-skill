---
title: "Glass Skeumorphic Music Card"
verb: "Spin"
category: "liquid-glass"
description: "The record cover and pressed transport buttons catch different highlights while the progress bevel follows its fill."
documentation: "references/liquid-glass/glass-skeumorphic-music-card.md"
license: "MIT"
---

# Glass Skeumorphic Music Card

The record cover and pressed transport buttons catch different highlights while the progress bevel follows its fill.

## Install

```sh
npx motion-ui-skill add glass-skeumorphic-music-card
```

## Usage

```tsx
import { GlassSkeumorphicMusicCard, type GlassSkeumorphicMusicCardProps } from "@/components/liquid-glass/glass-skeumorphic-music-card";

export function MediaPreview(props: GlassSkeumorphicMusicCardProps) {
  return <GlassSkeumorphicMusicCard {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Skeumorphic Music Card](../craft/skeumorphic-music-card.md).
