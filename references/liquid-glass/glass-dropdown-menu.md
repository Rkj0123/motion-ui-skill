---
title: "Glass Dropdown Menu"
verb: "Open"
description: "An action menu that stretches out of its trigger or unfolds around it from a button or GlassButtonGroup."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-dropdown-menu.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassDropdownMenu (Open)

> A few plain actions out of a button or a button group's overflow trigger.

## Install

```bash
npx motion-ui-skill add glass-dropdown-menu
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- A compact list of actions on one item: Rename, Duplicate, Share, Delete.
- The overflow menu attached to a `GlassButtonGroup` via `asChild`.

## Not for

- Picking a form value that stays displayed on the trigger: use `GlassSelect`.
- Two or three primary actions that fit visibly: use `GlassButtonGroup`.
- Nested submenus, checkboxes, or radio groups: use `GlassMenu`.

## Usage

```tsx
"use client";

import {
  GlassDropdownMenu,
  GlassDropdownMenuContent,
  GlassDropdownMenuItem,
  GlassDropdownMenuSeparator,
  GlassDropdownMenuTrigger,
} from "@/components/liquid-glass/glass-dropdown-menu";

export function GlassDropdownMenuExample() {
  return (
    <GlassDropdownMenu over="center">
      <GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger>
      <GlassDropdownMenuContent>
        <GlassDropdownMenuItem>Rename</GlassDropdownMenuItem>
        <GlassDropdownMenuItem>Duplicate</GlassDropdownMenuItem>
        <GlassDropdownMenuSeparator />
        <GlassDropdownMenuItem destructive>Delete</GlassDropdownMenuItem>
      </GlassDropdownMenuContent>
    </GlassDropdownMenu>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `over` | `'center' \| 'edge'` | — | Unfolds the button into the menu (`center` or `edge`) instead of stretching on a neck. |
| `from` | `'top' \| 'bottom'` | `'top'` | Entry direction when `over` is set. |
| `tempo` | `'default' \| 'quick'` | `'default'` | Open/close speed (`quick` uses 250 ms / 200 ms). |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` / `boolean` / `(open: boolean) => void` | — | Controlled or uncontrolled open state. |
| `GlassDropdownMenuTrigger.asChild` | `boolean` | `false` | Attaches the trigger to a `GlassButtonGroupItem`. |
| `GlassDropdownMenuContent.side` / `align` | `'top' \| 'bottom'` / `'start' \| 'center' \| 'end'` | `'bottom'` / `'center'` | Menu placement relative to the trigger. |
| `GlassDropdownMenuContent.sideOffset` | `number` | `12` | Gap between trigger and menu for the stretching neck. |
| `GlassDropdownMenuItem.onSelect` | `() => void` | — | Action callback on selection. |
| `GlassDropdownMenuItem.destructive` / `disabled` | `boolean` | `false` | Red destructive styling or disabled state. |

## Accessibility

- Implements the WAI-ARIA `menu` button pattern with `aria-haspopup`, arrow-key navigation, typeahead, and Escape focus return.
- Icon-only triggers require an `aria-label`.
