# Glass Rain Prism

A narrow glass cylinder bends the grain of Rain Prism and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassRainPrismBackground } from "@/components/liquid-glass/glass-rain-prism-background";

<GlassRainPrismBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassRainPrismBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
