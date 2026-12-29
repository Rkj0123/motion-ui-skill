---
title: "Glass Team Member"
verb: "Meet"
category: "liquid-glass"
description: "The portrait catches light around its edge while the revealed contact keys compress under a press."
documentation: "references/liquid-glass/glass-team-member.md"
license: "MIT"
---

# Glass Team Member

The portrait catches light around its edge while the revealed contact keys compress under a press.

## Install

```sh
npx motion-ui-skill add glass-team-member
```

## Usage

```tsx
import { GlassTeamMember, type GlassTeamMemberProps } from "@/components/liquid-glass/glass-team-member";

export function MediaPreview(props: GlassTeamMemberProps) {
  return <GlassTeamMember {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Team Member](../craft/team-member.md).
