# Glass Cherry Petal

A round glass lens gathers the surrounding color of Cherry Petal and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassCherryPetalBackground } from "@/components/liquid-glass/glass-cherry-petal-background";

<GlassCherryPetalBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassCherryPetalBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
