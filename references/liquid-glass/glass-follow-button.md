---
title: "Glass Follow Button"
verb: "Follow"
description: "An indigo glass follow control clears to a pale checked capsule when the relationship changes."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-follow-button.md"
license: "MIT"
---

# Glass Follow Button

An indigo glass follow control clears to a pale checked capsule when the relationship changes.

## Install

```bash
npx motion-ui-skill add glass-follow-button
```

## Usage

```tsx
import { GlassFollowButton } from "@/components/liquid-glass/glass-follow-button";

export function Example() {
  return <GlassFollowButton label="Follow" followingLabel="Following" />;
}
```

Set `defaultFollowing` for the initial state. Set `label` and `followingLabel` to localize both states. Both labels reserve space in the same grid cell while the active one is exposed to assistive technology. The component forwards its button ref and native attributes.
