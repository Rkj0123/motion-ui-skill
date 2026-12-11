---
title: "Glass Download with States"
verb: "Transfer"
category: "liquid-glass"
license: "MIT"
---

# Glass Download with States

A download arrow becomes a spinner and then a check in its raised key. The face draws inward during the download and releases a single optical pulse when the file is ready.

```bash
npx motion-ui-skill add glass-download-button
```

```tsx
import { GlassDownloadButton } from "@/components/liquid-glass/glass-download-button";

<GlassDownloadButton />
```

The [source API](../../references/craft/download-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-action-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
