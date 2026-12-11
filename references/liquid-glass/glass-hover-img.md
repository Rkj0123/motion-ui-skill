---
title: "Glass Hover Img"
verb: "Reveal"
category: "liquid-glass"
description: "The floating thumbnail carries a polished edge as it tracks the hovered project row."
documentation: "references/liquid-glass/glass-hover-img.md"
license: "MIT"
---

# Glass Hover Img

The floating thumbnail carries a polished edge as it tracks the hovered project row.

## Install

```sh
npx motion-ui-skill add glass-hover-img
```

## Usage

```tsx
import { GlassHoverImg, type GlassHoverImgProps } from "@/components/liquid-glass/glass-hover-img";

export function MediaPreview(props: GlassHoverImgProps) {
  return <GlassHoverImg {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Hover Img](../craft/hover-img.md).
