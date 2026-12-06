---
title: "Glass Button Group"
verb: "Share"
description: "Related actions sharing one liquid glass body and lens with roving toolbar focus and hover label reveals."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-button-group.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassButtonGroup (Share)

> Related actions sharing one body of glass; pointing at any item swells the shared lens.

## Install

```bash
npx motion-ui-skill add glass-button-group
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Two to five related actions on the same item: message toolbars, map controls, split buttons.
- Nested groups where primary and overflow actions sit side by side.

## Not for

- Selecting one active state among options: use `GlassTabs`.
- A single standalone button: use `GlassButton`.

## Usage

```tsx
"use client";

import { Archive, Ellipsis, Flag } from "lucide-react";
import {
  GlassButtonGroup,
  GlassButtonGroupItem,
  GlassButtonGroupSeparator,
} from "@/components/liquid-glass";

export function GlassButtonGroupExample() {
  return (
    <GlassButtonGroup aria-label="Message actions">
      <GlassButtonGroupItem reveal="Archive">
        <Archive />
      </GlassButtonGroupItem>
      <GlassButtonGroupItem reveal="Report">
        <Flag />
      </GlassButtonGroupItem>
      <GlassButtonGroupSeparator />
      <GlassButtonGroupItem aria-label="More">
        <Ellipsis />
      </GlassButtonGroupItem>
    </GlassButtonGroup>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Lays items out in a row or stacked column. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Group height: 32, 40, or 48 px. |
| `material` | `'tinted' \| 'clear'` | `'tinted'` | Tinted white (or custom `bg-*`) vs clear refracting glass. |
| `tint` | `number` | `0.6` | Clear glass backdrop tint opacity (`0` to `1`). |
| `disabled` | `boolean` | `false` | Disables all items while keeping them reachable via arrow keys. |
| `loop` | `boolean` | `true` | Wraps arrow-key focus from the last item back to the first. |
| `tempo` | `'default' \| 'quick'` | `'default'` | Label reveal/swap speed (`quick` uses 250 ms). |
| `GlassButtonGroupItem.reveal` | `string` | — | Reveals the text word beside an icon on hover or focus (and acts as `aria-label`). |
| `GlassButtonGroupItem.asChild` | `boolean` | `false` | Attaches the item to a child `<Link>` or menu trigger. |

## Accessibility

- Exposes `role="toolbar"` (nested groups become `role="group"`) with single-tab-stop roving focus.
- Arrow keys, Home, and End navigate between items; disabled items stay focusable with `aria-disabled`.
- Icon-only items without `reveal` must provide an `aria-label`.
