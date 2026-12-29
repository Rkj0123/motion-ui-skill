---
title: "Glass File dropzone"
verb: "Receive"
description: "A glass inset backs the original file drop area without covering its picker or file list."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-file-dropzone.md"
license: "MIT"
---

# Glass File dropzone

A glass inset backs the original file drop area without covering its picker or file list. Drag entry brightens the native drop surface; leaving or dropping releases it while validation/upload handlers stay in place.

Install with `npx motion-ui-skill add glass-file-dropzone` and import `GlassFileDropzone` from `@/components/liquid-glass/glass-file-dropzone`. The [source API](../../references/motion/file-dropzone.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
