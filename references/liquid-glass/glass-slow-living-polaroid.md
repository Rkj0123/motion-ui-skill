---
title: "Glass Slow Living Polaroid"
verb: "Collect"
category: "liquid-glass"
description: "A fine glass edge follows the skewed photo mount and preserves its tape and caption."
documentation: "references/liquid-glass/glass-slow-living-polaroid.md"
license: "MIT"
---

# Glass Slow Living Polaroid

A fine glass edge follows the skewed photo mount and preserves its tape and caption.

## Install

```sh
npx motion-ui-skill add glass-slow-living-polaroid
```

## Usage

```tsx
import { GlassSlowLivingPolaroid, type GlassSlowLivingPolaroidProps } from "@/components/liquid-glass/glass-slow-living-polaroid";

export function MediaPreview(props: GlassSlowLivingPolaroidProps) {
  return <GlassSlowLivingPolaroid {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Slow Living Polaroid](../craft/slow-living-polaroid.md).
