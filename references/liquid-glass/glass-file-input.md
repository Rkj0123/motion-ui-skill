---
title: "Glass File Input"
verb: "Receive"
description: "The file selector has a glass status rail within its original drop tray."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-file-input.md"
license: "MIT"
---

# Glass File Input

The file selector has a glass status rail within its original drop tray. Choosing or dropping a file lights the rail while its callback runs, settles green on success and shows a separate error finish on rejection.

Install with `npx motion-ui-skill add glass-file-input` and import `GlassFileInput` from `@/components/liquid-glass/glass-file-input`. The [source API](../../references/craft/file-input.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
