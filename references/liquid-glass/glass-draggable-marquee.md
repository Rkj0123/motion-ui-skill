---
title: "Glass Draggable Marquee"
verb: "Drag"
category: "liquid-glass"
description: "Each artwork carries a small glass rim as pointer drag or keyboard travel moves the strip."
documentation: "references/liquid-glass/glass-draggable-marquee.md"
license: "MIT"
---

# Glass Draggable Marquee

Each artwork carries a small glass rim as pointer drag or keyboard travel moves the strip.

## Install

```sh
npx motion-ui-skill add glass-draggable-marquee
```

## Usage

```tsx
import { GlassDraggableMarquee, type GlassDraggableMarqueeProps } from "@/components/liquid-glass/glass-draggable-marquee";

export function MediaPreview(props: GlassDraggableMarqueeProps) {
  return <GlassDraggableMarquee {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Draggable Marquee](../craft/draggable-marquee.md).
