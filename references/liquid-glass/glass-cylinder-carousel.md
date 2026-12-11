---
title: "Glass Cylinder Carousel"
verb: "Rotate"
category: "liquid-glass"
description: "The highlight travels with each carousel face through its projected arc as drag changes rotation."
documentation: "references/liquid-glass/glass-cylinder-carousel.md"
license: "MIT"
---

# Glass Cylinder Carousel

The highlight travels with each carousel face through its projected arc as drag changes rotation.

## Install

```sh
npx motion-ui-skill add glass-cylinder-carousel
```

## Usage

```tsx
import { GlassCylinderCarousel, type GlassCylinderCarouselProps } from "@/components/liquid-glass/glass-cylinder-carousel";

export function MediaPreview(props: GlassCylinderCarouselProps) {
  return <GlassCylinderCarousel {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Cylinder Carousel](../motion/cylinder-carousel.md).
