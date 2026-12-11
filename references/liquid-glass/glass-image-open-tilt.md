---
title: "Glass Image Open Tilt"
verb: "Expand"
category: "liquid-glass"
description: "The thumbnail’s bevel travels with its tilt and the expanded image gets a larger glass perimeter with its own close key."
documentation: "references/liquid-glass/glass-image-open-tilt.md"
license: "MIT"
---

# Glass Image Open Tilt

The thumbnail’s bevel travels with its tilt and the expanded image gets a larger glass perimeter with its own close key.

## Install

```sh
npx motion-ui-skill add glass-image-open-tilt
```

## Usage

```tsx
import { GlassImageOpenTilt, type GlassImageOpenTiltProps } from "@/components/liquid-glass/glass-image-open-tilt";

export function MediaPreview(props: GlassImageOpenTiltProps) {
  return <GlassImageOpenTilt {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Image Open Tilt](../motion/image-open-tilt.md).
