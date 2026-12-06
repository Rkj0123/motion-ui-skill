---
title: "Glass Dialog"
verb: "Rise"
description: "A frosted liquid glass modal or alert dialog that rises from the centre with spring settle and backdrop dim."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-dialog.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassDialog (Rise)

> A pane of glass that rises over the page, dims what waits behind it, and traps focus until resolved.

## Install

```bash
npx motion-ui-skill add glass-dialog
```

## Dependencies

- `@ui-sdk/core` (`0.1.0-beta.13`)
- `@ui-sdk/react` (`0.1.0-beta.13`)
- `react`

## Use it for

- Focused tasks the page must wait for: renaming, short forms, or destructive confirmations (`alert`).
- Global or inline (`inline` + `modal="trap-focus"`) dialogs driven by triggers or `createDialogController()`.

## Not for

- Small contextual controls tied to a button while the page remains active: use `GlassPopover`.
- Action menus or pickers: use `GlassMenu`, `GlassDropdownMenu`, or `GlassSelect`.
- Passive status notifications: use `GlassToaster`.

## Usage

```tsx
"use client";

import {
  GlassDialog,
  GlassDialogClose,
  GlassDialogContent,
  GlassDialogDescription,
  GlassDialogFooter,
  GlassDialogTitle,
  GlassDialogTrigger,
} from "@/components/liquid-glass/glass-dialog";

export function GlassDialogExample() {
  return (
    <GlassDialog>
      <GlassDialogTrigger>Rename board</GlassDialogTrigger>
      <GlassDialogContent>
        <GlassDialogTitle>Rename board</GlassDialogTitle>
        <GlassDialogDescription>
          Everyone on the team will see the new name.
        </GlassDialogDescription>
        <GlassDialogFooter>
          <GlassDialogClose>Cancel</GlassDialogClose>
          <GlassDialogClose variant="solid">Save</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `open` / `defaultOpen` / `onOpenChange` | `boolean` / `boolean` / `(open, details) => void` | — | Controlled or uncontrolled open state with close reason and `returnValue`. |
| `alert` | `boolean` | `false` | Switches to `alertdialog` semantics (outside click does not dismiss). |
| `modal` | `boolean \| 'trap-focus'` | `true` | `true` dims and locks page; `'trap-focus'` scopes Tab inside inline boxes. |
| `dismissible` | `boolean` | `true` | Whether Escape and backdrop clicks close the dialog. |
| `controller` | `DialogController` | — | External controller from `createDialogController()` or `createConfirm()`. |
| `GlassDialogTrigger` | `GlassButtonProps & { asChild?, shortcut? }` | — | Trigger rendered as a `GlassButton` or on its child element. |
| `GlassDialogContent.dim` | `number` | `0.3` | Backdrop dim opacity (`0` to `1`). |
| `GlassDialogContent.tint` / `blur` | `number` | `0.6` / `10.25` | Pane glass tint opacity and backdrop blur radius. |
| `GlassDialogContent.inline` | `boolean` | `false` | Confines pane and dim inside its nearest positioned container. |
| `GlassDialogClose.variant` | `'quiet' \| 'solid' \| 'destructive'` | `'quiet'` | Action button visual hierarchy inside `GlassDialogFooter`. |

## Accessibility

- Exposes `role="dialog"` (or `role="alertdialog"` with `alert`) labelled by `GlassDialogTitle`.
- Traps focus on open, supports Escape dismissal, and returns focus to the trigger on close.
- Degrades to a cross-fading frosted panel under `prefers-reduced-motion` or without WebGL2.
