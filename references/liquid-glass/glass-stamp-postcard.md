---
title: "Glass Stamp Postcard"
verb: "Post"
category: "liquid-glass"
description: "The photograph and angled postage stamp carry separate highlights without covering the address text."
documentation: "references/liquid-glass/glass-stamp-postcard.md"
license: "MIT"
---

# Glass Stamp Postcard

The photograph and angled postage stamp carry separate highlights without covering the address text.

## Install

```sh
npx motion-ui-skill add glass-stamp-postcard
```

## Usage

```tsx
import { GlassStampPostcard, type GlassStampPostcardProps } from "@/components/liquid-glass/glass-stamp-postcard";

export function MediaPreview(props: GlassStampPostcardProps) {
  return <GlassStampPostcard {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Stamp Postcard](../craft/stamp-postcard.md).
