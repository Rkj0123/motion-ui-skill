---
title: "Glass Story Cards"
verb: "Read"
category: "liquid-glass"
description: "As a story reaches the center its edge changes pigment and the navigation arrows retain independent glass faces."
documentation: "references/liquid-glass/glass-story-card.md"
license: "MIT"
---

# Glass Story Cards

As a story reaches the center its edge changes pigment and the navigation arrows retain independent glass faces.

## Install

```sh
npx motion-ui-skill add glass-story-card
```

## Usage

```tsx
import { GlassStoryCard, type GlassStoryCardProps } from "@/components/liquid-glass/glass-story-card";

export function MediaPreview(props: GlassStoryCardProps) {
  return <GlassStoryCard {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Story Cards](../motion/story-card.md).
