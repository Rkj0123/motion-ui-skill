---
title: "Glass Gallery Wall"
verb: "Hang"
category: "liquid-glass"
description: "A slim polished mat follows the photograph and its inset paper frame."
documentation: "references/liquid-glass/glass-gallery-wall.md"
license: "MIT"
---

# Glass Gallery Wall

A slim polished mat follows the photograph and its inset paper frame.

## Install

```sh
npx motion-ui-skill add glass-gallery-wall
```

## Usage

```tsx
import { GlassGalleryWall, type GlassGalleryWallProps } from "@/components/liquid-glass/glass-gallery-wall";

export function MediaPreview(props: GlassGalleryWallProps) {
  return <GlassGalleryWall {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Gallery Wall](../craft/gallery-wall.md).
