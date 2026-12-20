---
title: "Glass Apple Browser"
verb: "Browse"
category: "liquid-glass"
description: "The location field and content viewport catch independent reflections in the selected browser theme."
documentation: "references/liquid-glass/glass-browser.md"
license: "MIT"
---

# Glass Apple Browser

The location field and content viewport catch independent reflections in the selected browser theme.

## Install

```sh
npx motion-ui-skill add glass-browser
```

## Usage

```tsx
import { GlassBrowser, type GlassBrowserProps } from "@/components/liquid-glass/glass-browser";

export function MediaPreview(props: GlassBrowserProps) {
  return <GlassBrowser {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Apple Browser](../craft/browser.md).
