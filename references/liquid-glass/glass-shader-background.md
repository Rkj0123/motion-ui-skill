# Glass Shader Background

A bank of glass flutes bends the selected shader without drawing a second copy of its canvas.

Changing the field changes the flute spacing; each native shader frame is displaced in opposite directions at the two edges of each flute.

```tsx
import { GlassShaderBackground } from "@/components/liquid-glass/glass-shader-background";

<GlassShaderBackground variant="waves" colorBack="#123b50" colorFront="#b5f4df" />
```

Accepts the original 21-variant prop union, including the shader’s colors and dimensions. The displacement filter reads the composited frame, not a WebGL readback. Animated sources freeze for reduced motion; an offscreen scene releases the shader. Without WebGL2, a color-matched CSS field still passes through the flutes.
