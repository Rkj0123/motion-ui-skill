# Glass Sunset Bloom

A round glass lens gathers the surrounding color of Sunset Bloom and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassSunsetBloomBackground } from "@/components/liquid-glass/glass-sunset-bloom-background";

<GlassSunsetBloomBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassSunsetBloomBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
