---
title: "Glass Github Repo"
verb: "Star"
category: "liquid-glass"
description: "Starring the repository tints the star lens and updates its count. Removing the star clears both."
documentation: "references/liquid-glass/glass-github-repo.md"
license: "MIT"
---

# Glass Github Repo

Starring the repository tints the star lens and updates its count. Removing the star clears both.

## Install

```sh
npx motion-ui-skill add glass-github-repo
```

## Usage

```tsx
import { GlassGithubRepo, type GlassGithubRepoProps } from "@/components/liquid-glass/glass-github-repo";

export function MediaPreview(props: GlassGithubRepoProps) {
  return <GlassGithubRepo {...props} />;
}
```

For the accepted inputs, defaults and callback signatures, see [Github Repo](../craft/github-repo.md).
