---
title: "Glass Action Button"
verb: "Merge"
description: "An async action button whose arrow droplet melts into the body on press and stays merged through completion."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-action-button.md"
license: "MIT"
source: "https://github.com/bilalgursen/liquid-glass"
---

# GlassActionButton (Merge)

> A button for one async action. Its arrow floats apart as a glass droplet; press it and the droplet melts into the body, and stays.

## Install

```bash
npx motion-ui-skill add glass-action-button
```

## Dependencies

- `react`
- `react-dom`

## Use it for

- One async commit whose result belongs on the button: Deploy, Publish, Subscribe, Pay.
- Actions that stay done, where the merged `"Deployed ✓"` state reflects the new page state.

## Not for

- Plain links and instant actions: use `GlassButton`.
- Toggling back and forth between two states: use `GlassTabs`.
- Multiple buttons on the same screen: the gooey droplet is meant for one hero commit.

## Usage

```tsx
"use client";

import { GlassActionButton } from "@/components/liquid-glass";

export function GlassActionButtonExample() {
  return (
    <GlassActionButton
      material="tinted"
      className="bg-blue-600 text-white"
      pendingLabel="Deploying"
      successLabel="Deployed"
      onAction={() => new Promise((resolve) => setTimeout(resolve, 1200))}
    >
      Deploy
    </GlassActionButton>
  );
}
```

## API Reference

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `children` | `ReactNode` | — | Idle label and accessible name. |
| `onAction` | `() => unknown` | — | Required. Runs on press; returning a Promise holds pending state until settled. |
| `onActionError` | `(error: unknown) => void` | — | Called if `onAction` throws or rejects; returns button to idle. |
| `pendingLabel` | `ReactNode` | `children` | Label shown beside the spinner while running. |
| `successLabel` | `ReactNode` | `children` | Label shown beside the check after success. |
| `errorLabel` | `ReactNode` | `children` | Replaces the idle label after failure until the next press. |
| `resetAfter` | `number` | `0` | Milliseconds after success before splitting back to idle (`0` stays merged). |
| `resetKey` | `unknown` | — | Changing this key returns the button to idle and splits the droplet off again. |
| `icon` | `ReactNode` | arrow | Custom idle icon inside the droplet. |
| `sweep` | `boolean \| GlassActionSweep` | `false` | Runs a page turn (`sweepPage`) on success with `{ change, from, colors, look, tune }`. |
| `material` | `'clear' \| 'tinted'` | `'clear'` | Glass surface style. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button height: 32, 40, or 48 px. |
| `tint` | `number` | — | Clear glass backdrop tint opacity (`0` to `1`). |
| `className` | `string` | — | Additional classes (e.g. `bg-*`, `text-*`). |

## Accessibility

- Uses a real `<button>` supporting Enter and Space activation.
- Sets `aria-busy` while pending and `aria-disabled` while pending or succeeded so focus stays on the control.
- Announces state transitions via a `role="status"` live region and skips animation under `prefers-reduced-motion`.
