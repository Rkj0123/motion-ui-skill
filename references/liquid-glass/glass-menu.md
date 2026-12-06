---
title: "Glass Menu"
verb: "Grow"
description: "A full-featured glass menu that pours from its trigger button with support for checkboxes, radios, shortcuts, and submenus."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-menu.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassMenu (Grow)

> A full menu whose button's own glass pours into the menu surface on any side.

## Install

```bash
npx motion-ui-skill add glass-menu
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Structured menus with checkbox items, radio groups, labelled sections, keyboard shortcuts, and nested submenus.
- Menus anchored to any edge (`top`, `bottom`, `left`, `right`) or growing out of a `GlassButtonGroup` overflow icon.

## Not for

- A few flat action items: use `GlassDropdownMenu`.
- Selecting a persistent form value: use `GlassSelect`.
- Inline forms or notes: use `GlassPopover`.

## Usage

```tsx
"use client";

import { Ellipsis } from "lucide-react";
import {
  GlassMenu,
  GlassMenuContent,
  GlassMenuItem,
  GlassMenuSeparator,
  GlassMenuSub,
  GlassMenuSubContent,
  GlassMenuSubTrigger,
  GlassMenuTrigger,
} from "@/components/liquid-glass/glass-menu";

export function GlassMenuExample() {
  return (
    <GlassMenu>
      <GlassMenuTrigger aria-label="More" className="w-12 px-0">
        <Ellipsis />
      </GlassMenuTrigger>
      <GlassMenuContent align="center">
        <GlassMenuItem>Save to library</GlassMenuItem>
        <GlassMenuSub>
          <GlassMenuSubTrigger>Move to</GlassMenuSubTrigger>
          <GlassMenuSubContent>
            <GlassMenuItem>Archive</GlassMenuItem>
          </GlassMenuSubContent>
        </GlassMenuSub>
        <GlassMenuSeparator />
        <GlassMenuItem destructive>Delete</GlassMenuItem>
      </GlassMenuContent>
    </GlassMenu>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `tempo` | `'default' \| 'quick'` | `'default'` | Open/close speed (`quick` uses 250 ms / 200 ms). |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` / `boolean` / `(open: boolean) => void` | — | Controlled or uncontrolled open state. |
| `GlassMenuTrigger.asChild` | `boolean` | `false` | Renders trigger on a child (`GlassButtonGroupItem`). |
| `GlassMenuContent.side` | `'bottom' \| 'top' \| 'left' \| 'right'` | `'bottom'` | Side of the trigger where the menu grows. |
| `GlassMenuContent.align` | `'start' \| 'center' \| 'end'` | `'start'` | Alignment along the trigger edge. |
| `GlassMenuContent.sideOffset` | `number` | `8` | Pixel gap between trigger and menu. |
| `GlassMenuItem.onSelect` / `shortcut` | `() => void` / `string` | — | Action callback and shortcut keybinding (e.g. `Mod+R`). |
| `GlassMenuItem.destructive` / `disabled` | `boolean` | `false` | Red destructive style or disabled state. |
| `GlassMenuCheckboxItem` | `value, checked, onCheckedChange` | — | Toggleable menu option with trailing checkmark. |
| `GlassMenuRadioGroup` / `RadioItem` | `value, onValueChange` | — | Single-select radio group inside the menu. |
| `GlassMenuSub` / `SubTrigger` / `SubContent` | `children` | — | Nested submenu container, trigger row, and card. |

## Accessibility

- Implements the WAI-ARIA `menu` pattern (`menuitem`, `menuitemcheckbox`, `menuitemradio`), including Right/Left arrow submenu traversal.
- Restores focus to the trigger when closed via Escape or item selection.
