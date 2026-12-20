---
title: "Glass Gallery Grid"
verb: "Browse"
category: "liquid-glass"
description: "The lead photo and two crops receive individual panes that follow the gallery grid."
documentation: "references/liquid-glass/glass-gallery-grid.md"
license: "MIT"
---

# Glass Gallery Grid

The lead photo and two crops receive individual panes that follow the gallery grid.

## Install

```sh
npx motion-ui-skill add glass-gallery-grid
```

## Usage

```tsx
import { GlassGalleryGrid, type GlassGalleryGridProps } from "@/components/liquid-glass/glass-gallery-grid";

export function MediaPreview(props: GlassGalleryGridProps) {
  return <GlassGalleryGrid {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Gallery Grid](../craft/gallery-grid.md).
