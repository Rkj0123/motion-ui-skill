---
title: "Glass Carousel"
verb: "Slide"
category: "liquid-glass"
description: "Slides keep their optical edges through travel; playback tint and the expanding marker follow the carousel state."
documentation: "references/liquid-glass/glass-carousel.md"
license: "MIT"
---

# Glass Carousel

Slides keep their optical edges through travel; playback tint and the expanding marker follow the carousel state.

## Install

```sh
npx motion-ui-skill add glass-carousel
```

## Usage

```tsx
import { GlassCarousel, type GlassCarouselProps } from "@/components/liquid-glass/glass-carousel";

export function MediaPreview(props: GlassCarouselProps) {
  return <GlassCarousel {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Carousel](../motion/carousel.md).
