---
title: "Glass Museum Placard"
verb: "Flip"
category: "liquid-glass"
description: "Two beveled labels rotate with the placard and its flip control takes the reverse-side tint."
documentation: "references/liquid-glass/glass-museum-placard.md"
license: "MIT"
---

# Glass Museum Placard

Two beveled labels rotate with the placard and its flip control takes the reverse-side tint.

## Install

```sh
npx motion-ui-skill add glass-museum-placard
```

## Usage

```tsx
import { GlassMuseumPlacard, type GlassMuseumPlacardProps } from "@/components/liquid-glass/glass-museum-placard";

export function MediaPreview(props: GlassMuseumPlacardProps) {
  return <GlassMuseumPlacard {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Museum Placard](../craft/museum-placard.md).
