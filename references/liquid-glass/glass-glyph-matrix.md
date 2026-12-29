# Glass Glyph Matrix

A narrow glass reader snaps onto a column of native phosphor rain and enlarges live glyphs at that position.

The same pointer that excites the native rain snaps the reader to the nearest column; reset centers the reader, and pause stops the live sample.

```tsx
import { GlassGlyphMatrix } from "@/components/liquid-glass/glass-glyph-matrix";

<GlassGlyphMatrix fontSize={16} color="#68e5cf" />
```

The forwarded handle retains reset() and togglePause(). The source keeps its canvas rain, charset, color controls and foreground slot. Touch does not chase the pointer. Reduced motion uses the native still pattern; the reader has a CSS bezel without WebGL2.
