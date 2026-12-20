---
title: "Glass Image compare"
verb: "Compare"
category: "liquid-glass"
description: "Dragging carries the glass handle with the dividing line and brightens its bevel until release."
documentation: "references/liquid-glass/glass-image-compare.md"
license: "MIT"
---

# Glass Image compare

Dragging carries the glass handle with the dividing line and brightens its bevel until release.

## Install

```sh
npx motion-ui-skill add glass-image-compare
```

## Usage

```tsx
import { GlassImageCompare, type GlassImageCompareProps } from "@/components/liquid-glass/glass-image-compare";

export function MediaPreview(props: GlassImageCompareProps) {
  return <GlassImageCompare {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Image compare](../motion/image-compare.md).
