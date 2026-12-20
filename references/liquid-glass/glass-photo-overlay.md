---
title: "Glass Glass Overlay Image"
verb: "Explore"
category: "liquid-glass"
description: "A beveled information plate sits on the image while the like, share and explore controls catch separate press highlights."
documentation: "references/liquid-glass/glass-photo-overlay.md"
license: "MIT"
---

# Glass Glass Overlay Image

A beveled information plate sits on the image while the like, share and explore controls catch separate press highlights.

## Install

```sh
npx motion-ui-skill add glass-photo-overlay
```

## Usage

```tsx
import { GlassPhotoOverlay, type GlassPhotoOverlayProps } from "@/components/liquid-glass/glass-photo-overlay";

export function MediaPreview(props: GlassPhotoOverlayProps) {
  return <GlassPhotoOverlay {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Glass Overlay Image](../craft/glass-overlay-image.md).
