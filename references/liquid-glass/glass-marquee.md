---
title: "Glass Marquee"
verb: "Scroll"
category: "liquid-glass"
description: "Each moving child carries its own polished edge through the marquee seam."
documentation: "references/liquid-glass/glass-marquee.md"
license: "MIT"
---

# Glass Marquee

Each moving child carries its own polished edge through the marquee seam.

## Install

```sh
npx motion-ui-skill add glass-marquee
```

## Usage

```tsx
import { GlassMarquee, type GlassMarqueeProps } from "@/components/liquid-glass/glass-marquee";

export function MediaPreview(props: GlassMarqueeProps) {
  return <GlassMarquee {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Marquee](../motion/marquee.md).
