---
title: "Glass Split Showcase"
verb: "Compare"
category: "liquid-glass"
description: "Each project panel’s bevel travels with its own spring and its link keeps a separate glass pressure response."
documentation: "references/liquid-glass/glass-split-showcase.md"
license: "MIT"
---

# Glass Split Showcase

Each project panel’s bevel travels with its own spring and its link keeps a separate glass pressure response.

## Install

```sh
npx motion-ui-skill add glass-split-showcase
```

## Usage

```tsx
import { GlassSplitShowcase, type GlassSplitShowcaseProps } from "@/components/liquid-glass/glass-split-showcase";

export function MediaPreview(props: GlassSplitShowcaseProps) {
  return <GlassSplitShowcase {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Split Showcase](../craft/split-showcase.md).
