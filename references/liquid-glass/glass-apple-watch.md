---
title: "Glass Apple Watch"
verb: "Wear"
category: "liquid-glass"
description: "A curved watch crystal sits over the display and the crown catches a separate rim highlight."
documentation: "references/liquid-glass/glass-apple-watch.md"
license: "MIT"
---

# Glass Apple Watch

A curved watch crystal sits over the display and the crown catches a separate rim highlight.

## Install

```sh
npx motion-ui-skill add glass-apple-watch
```

## Usage

```tsx
import { GlassAppleWatch, type GlassAppleWatchProps } from "@/components/liquid-glass/glass-apple-watch";

export function MediaPreview(props: GlassAppleWatchProps) {
  return <GlassAppleWatch {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Apple Watch](../craft/apple-watch.md).
