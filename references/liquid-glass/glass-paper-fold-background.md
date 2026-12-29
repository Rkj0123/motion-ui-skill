# Glass Paper Fold

A beveled glass tile enlarges the pattern of Paper Fold and follows the pointer on a spring. Pointer exit returns the lens to rest. Reduced motion keeps it in its resting position.

```tsx
import { GlassPaperFoldBackground } from "@/components/liquid-glass/glass-paper-fold-background";

<GlassPaperFoldBackground className="min-h-48 rounded-3xl">
  {/* Foreground content */}
</GlassPaperFoldBackground>
```

The background forwards div attributes, children and its ref to the original surface. The decorative lens sits behind the content. Give the surface a height or content to establish its dimensions.
