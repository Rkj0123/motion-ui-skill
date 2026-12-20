---
title: "Glass Polaroid Image"
verb: "Develop"
category: "liquid-glass"
description: "The photographic aperture and the wider print edge carry separate highlights through the print rotation."
documentation: "references/liquid-glass/glass-polaroid-image.md"
license: "MIT"
---

# Glass Polaroid Image

The photographic aperture and the wider print edge carry separate highlights through the print rotation.

## Install

```sh
npx motion-ui-skill add glass-polaroid-image
```

## Usage

```tsx
import { GlassPolaroidImage, type GlassPolaroidImageProps } from "@/components/liquid-glass/glass-polaroid-image";

export function MediaPreview(props: GlassPolaroidImageProps) {
  return <GlassPolaroidImage {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Polaroid Image](../craft/polaroid-image.md).
