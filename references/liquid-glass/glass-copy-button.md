---
title: "Glass Copy Button"
verb: "Copy"
description: "Copies text and turns the ink-colored glass teal while the confirmation check settles."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-copy-button.md"
license: "MIT"
---

# Glass Copy Button

Copies text and turns the ink-colored glass teal while the confirmation check settles.

## Install

```bash
npx motion-ui-skill add glass-copy-button
```

## Usage

```tsx
import { GlassCopyButton } from "@/components/liquid-glass/glass-copy-button";

export function Example() {
  const command = "npm install motion";
  return <GlassCopyButton textToCopy={command} showText />;
}
```

Pass the string to copy in `textToCopy`. Set `showText` to display the current label beside the icon. The labels default to `Copy` and `Copied!`. The confirmation resets after `timeout` milliseconds (default 2000). The state changes after the clipboard write succeeds. The browser requires a secure context and clipboard access. Standard Motion button props pass through.
