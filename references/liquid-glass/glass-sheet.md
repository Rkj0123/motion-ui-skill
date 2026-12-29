# Glass Sheet

The sheet’s activation button, sliding surface and drag grip are separate optical planes; sheet gestures stay on the original handle.

Import `GlassSheet` from `@/components/liquid-glass/glass-sheet`. It retains the [source component’s API](../craft/sheet.md) and adapts its own working elements, not a surrounding card. The [interactive preview](../../components/previews/liquid-glass/glass-sheet.preview.tsx) includes the required composition.

Material reference: [`glass-dialog`](./glass-dialog.md). Without WebGL2 the controls keep their native behavior and a CSS rim; reduced motion uses the still surface.
