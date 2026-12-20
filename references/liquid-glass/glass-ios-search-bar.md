---
title: "Glass iOS-style Search Bar"
verb: "Expand"
description: "The iOS search bar brings up a glass edge as its field expands."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-ios-search-bar.md"
license: "MIT"
---

# Glass iOS-style Search Bar

The iOS search bar brings up a glass edge as its field expands. Focus expands the width and lights the edge; clear, submit and blur continue using the original native input.

Install with `npx motion-ui-skill add glass-ios-search-bar` and import `GlassIosSearchBar` from `@/components/liquid-glass/glass-ios-search-bar`. The [source API](../../references/craft/ios-search-bar.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
