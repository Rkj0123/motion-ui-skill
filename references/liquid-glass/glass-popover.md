---
title: "Glass Popover"
verb: "Unfold"
description: "A compact floating panel that unfolds directly out of its trigger button and folds back when dismissed."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-popover.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassPopover (Unfold)

> A small surface its button unfolds into, right where the button is.

## Install

```bash
npx motion-ui-skill add glass-popover
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Secondary details or quick choices tied to one button: reminder presets, colour pickers, compact inline forms.
- Content that belongs to its trigger and should leave the rest of the page usable.

## Not for

- Plain lists of commands: use `GlassDropdownMenu`.
- Form value selection: use `GlassSelect`.
- Hover-only tooltips: the button is absorbed into the popover while open, so activation requires a press.

## Usage

```tsx
"use client";

import {
  GlassPopover,
  GlassPopoverClose,
  GlassPopoverContent,
  GlassPopoverDescription,
  GlassPopoverTitle,
  GlassPopoverTrigger,
} from "@/components/liquid-glass/glass-popover";

export function GlassPopoverExample() {
  return (
    <GlassPopover>
      <GlassPopoverTrigger>Remind me</GlassPopoverTrigger>
      <GlassPopoverContent>
        <GlassPopoverTitle>Remind me</GlassPopoverTitle>
        <GlassPopoverDescription>
          Choose when to receive a single reminder.
        </GlassPopoverDescription>
        <GlassPopoverClose variant="solid">Tomorrow morning</GlassPopoverClose>
      </GlassPopoverContent>
    </GlassPopover>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `from` | `'bottom' \| 'top'` | `'bottom'` | Direction the popover travels relative to the button. |
| `tempo` | `'default' \| 'quick'` | `'default'` | Open/close speed (`quick` uses 250 ms / 200 ms). |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` / `boolean` / `(open: boolean) => void` | — | Controlled or uncontrolled open state. |
| `modal` | `boolean \| 'trap-focus'` | `false` | `false` keeps the rest of the page interactive. |
| `GlassPopoverContent.over` | `'center' \| 'edge'` | `'center'` | Anchors over the trigger centre or expands from its edge. |
| `GlassPopoverContent.side` / `align` | `'top' \| 'bottom'` / `'start' \| 'center' \| 'end'` | `'bottom'` / `'center'` | Placement when `over="edge"` is used. |
| `GlassPopoverContent.sideOffset` | `number` | — | Optional explicit pixel offset from the trigger. |
| `GlassPopoverClose.variant` | `'quiet' \| 'solid'` | `'quiet'` | Button style inside the popover (`solid` for the primary action). |

## Accessibility

- Exposes `aria-expanded` on the trigger and moves focus into the `dialog` content on open.
- Escape, outside clicks, or `GlassPopoverClose` dismiss the panel and restore focus to the trigger.
