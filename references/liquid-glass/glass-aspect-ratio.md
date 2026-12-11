---
title: "Glass Aspect Ratio"
verb: "Frame"
category: "liquid-glass"
description: "The aperture holds the requested ratio and its cool rim brightens when the media entrance finishes."
documentation: "references/liquid-glass/glass-aspect-ratio.md"
license: "MIT"
---

# Glass Aspect Ratio

The aperture holds the requested ratio and its cool rim brightens when the media entrance finishes.

## Install

```sh
npx motion-ui-skill add glass-aspect-ratio
```

## Usage

```tsx
import { GlassAspectRatio, type GlassAspectRatioProps } from "@/components/liquid-glass/glass-aspect-ratio";

export function MediaPreview(props: GlassAspectRatioProps) {
  return <GlassAspectRatio {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Aspect Ratio](../motion/aspect-ratio.md).
