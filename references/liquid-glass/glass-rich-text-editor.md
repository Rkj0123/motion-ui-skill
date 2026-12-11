---
title: "Glass Rich text editor"
verb: "Format"
description: "Glass tools sit outside the editable document: the formatting tray and slash-command menu each have a material surface."
category: "liquid-glass"
documentation: "references/liquid-glass/glass-rich-text-editor.md"
license: "MIT"
---

# Glass Rich text editor

Glass tools sit outside the editable document: the formatting tray and slash-command menu each have a material surface. Selecting text or opening slash commands reveals the appropriate tray; text selection, formatting history and editable HTML stay owned by the editor.

Install with `npx motion-ui-skill add glass-rich-text-editor` and import `GlassRichTextEditor` from `@/components/liquid-glass/glass-rich-text-editor`. The [source API](../../references/motion/rich-text-editor.md) stays the same. Labels, hit targets and event handlers remain on the original control. The bevel retains a CSS finish without WebGL2; reduced motion keeps the material change without the pulse.
