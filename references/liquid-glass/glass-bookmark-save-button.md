---
title: "Glass Bookmark Save"
verb: "Mark"
category: "liquid-glass"
license: "MIT"
---

# Glass Bookmark Save

A tap fills the bookmark and warms its square-cut lens to amber. Tap again to clear it. Both labels share one grid cell so changing state cannot shift nearby controls.

```bash
npx motion-ui-skill add glass-bookmark-save-button
```

```tsx
import { GlassBookmarkSaveButton } from "@/components/liquid-glass/glass-bookmark-save-button";

<GlassBookmarkSaveButton label="Save article" savedLabel="Article saved" />
```

The [original bookmark](../craft/bookmark-save-button.md) supplies the API: `defaultSaved`, `label`, `savedLabel`, a forwarded button ref, normal button attributes and `onClick`. Only the active label is announced and `aria-pressed` carries the state. The [Glass Button](./glass-button.md) supplies the press response. Without WebGL the face changes from a lightly outlined key to an amber-tinted key.
