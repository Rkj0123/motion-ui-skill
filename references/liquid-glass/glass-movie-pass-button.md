---
title: "Glass Movie Pass Button"
verb: "Tear"
category: "liquid-glass"
license: "MIT"
---

# Glass Movie Pass Button

The ticket body and its detachable stub are two separate, masked glass pieces. Tearing springs the original stub around its hinge while its own rim flares; the larger piece keeps its darker edge.

```bash
npx motion-ui-skill add glass-movie-pass-button
```

```tsx
import { GlassMoviePassButton } from "@/components/liquid-glass/glass-movie-pass-button";

<GlassMoviePassButton stub="01">Admit one</GlassMoviePassButton>
```

The [source API](../../references/craft/movie-pass-button.md) defines the input, variants and callbacks. The [native glass reference](./glass-button.md) describes the material. The underlying control and its labels stay in the DOM without WebGL.
