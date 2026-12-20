# Glass Liquid Metal

Cursor velocity changes the chrome shader’s ridge distortion and separates the red and blue channels in its clear coat.

A fast stroke increases ridge distortion, tilts the field and pulls the color channels apart; stopping, cancellation or leaving restores the resting metal.

```tsx
import { GlassLiquidMetal } from "@/components/liquid-glass/glass-liquid-metal";

<GlassLiquidMetal colorBack="#778995" colorTint="#eefaff" repetition={4} />
```

Uses the same Paper Design LiquidMetal shader and source controls, including speed, repetition, scale and tint. Reduced motion freezes the field and disables velocity response. Offscreen scenes release the shader; a metallic gradient remains without WebGL2. GlassLiquidMetalButton also preserves native button/link behavior, size, icon, disabled state and configurable metal border.
