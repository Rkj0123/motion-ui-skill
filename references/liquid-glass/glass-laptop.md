---
title: "Glass Apple Macbook"
verb: "Present"
category: "liquid-glass"
description: "The display perimeter catches the pointer highlight while the lower bar follows the selected hardware finish."
documentation: "references/liquid-glass/glass-laptop.md"
license: "MIT"
---

# Glass Apple Macbook

The display perimeter catches the pointer highlight while the lower bar follows the selected hardware finish.

## Install

```sh
npx motion-ui-skill add glass-laptop
```

## Usage

```tsx
import { GlassLaptop, type GlassLaptopProps } from "@/components/liquid-glass/glass-laptop";

export function MediaPreview(props: GlassLaptopProps) {
  return <GlassLaptop {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Apple Macbook](../craft/laptop.md).
