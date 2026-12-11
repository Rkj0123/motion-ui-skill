---
title: "Glass Photo Contact Sheet"
verb: "Inspect"
category: "liquid-glass"
description: "Each frame number and thumbnail has its own glass edge, aligned to the contact sheet grid."
documentation: "references/liquid-glass/glass-photo-contact-sheet.md"
license: "MIT"
---

# Glass Photo Contact Sheet

Each frame number and thumbnail has its own glass edge, aligned to the contact sheet grid.

## Install

```sh
npx motion-ui-skill add glass-photo-contact-sheet
```

## Usage

```tsx
import { GlassPhotoContactSheet, type GlassPhotoContactSheetProps } from "@/components/liquid-glass/glass-photo-contact-sheet";

export function MediaPreview(props: GlassPhotoContactSheetProps) {
  return <GlassPhotoContactSheet {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Photo Contact Sheet](../craft/photo-contact-sheet.md).
