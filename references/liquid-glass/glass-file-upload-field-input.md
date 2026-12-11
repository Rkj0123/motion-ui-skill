---
title: "Glass File Upload Field Input"
verb: "Drop"
description: "The upload target’s image badge is set in glass, separate from the file input."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-file-upload-field-input.md"
license: "MIT"
---

# Glass File Upload Field Input

The upload target’s image badge is set in glass, separate from the file input. Dragging over the target brightens the badge; type validation, keyboard file selection and removal remain in the original field.

Install with `npx motion-ui-skill add glass-file-upload-field-input` and import `GlassFileUploadFieldInput` from `@/components/liquid-glass/glass-file-upload-field-input`. The [source API](../../references/craft/file-upload-field-input.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
