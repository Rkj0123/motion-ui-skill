---
title: "Glass Film Strip"
verb: "Expose"
category: "liquid-glass"
description: "Each negative and frame number catches a short reflection within the strip’s original perforations."
documentation: "references/liquid-glass/glass-film-strip.md"
license: "MIT"
---

# Glass Film Strip

Each negative and frame number catches a short reflection within the strip’s original perforations.

## Install

```sh
npx motion-ui-skill add glass-film-strip
```

## Usage

```tsx
import { GlassFilmStrip, type GlassFilmStripProps } from "@/components/liquid-glass/glass-film-strip";

export function MediaPreview(props: GlassFilmStripProps) {
  return <GlassFilmStrip {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Film Strip](../craft/film-strip.md).
