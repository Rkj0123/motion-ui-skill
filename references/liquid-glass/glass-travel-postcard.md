---
title: "Glass Travel Postcard"
verb: "Visit"
category: "liquid-glass"
description: "The travel photograph, stamp and inset print catch light on their own planes."
documentation: "references/liquid-glass/glass-travel-postcard.md"
license: "MIT"
---

# Glass Travel Postcard

The travel photograph, stamp and inset print catch light on their own planes.

## Install

```sh
npx motion-ui-skill add glass-travel-postcard
```

## Usage

```tsx
import { GlassTravelPostcard, type GlassTravelPostcardProps } from "@/components/liquid-glass/glass-travel-postcard";

export function MediaPreview(props: GlassTravelPostcardProps) {
  return <GlassTravelPostcard {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Travel Postcard](../craft/travel-postcard.md).
