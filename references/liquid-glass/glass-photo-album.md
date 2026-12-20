---
title: "Glass Photo Album"
verb: "Turn"
category: "liquid-glass"
description: "Moving through the album changes the selected marker while the photograph stays beneath a fixed glass rim."
documentation: "references/liquid-glass/glass-photo-album.md"
license: "MIT"
---

# Glass Photo Album

Moving through the album changes the selected marker while the photograph stays beneath a fixed glass rim.

## Install

```sh
npx motion-ui-skill add glass-photo-album
```

## Usage

```tsx
import { GlassPhotoAlbum, type GlassPhotoAlbumProps } from "@/components/liquid-glass/glass-photo-album";

export function MediaPreview(props: GlassPhotoAlbumProps) {
  return <GlassPhotoAlbum {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Photo Album](../craft/photo-album.md).
