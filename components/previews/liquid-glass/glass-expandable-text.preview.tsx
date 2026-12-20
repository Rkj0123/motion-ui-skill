"use client";

import { GlassExpandableText } from "@/components/liquid-glass/glass-expandable-text";
import { TypeSpecimen, TypeKey } from "@/components/liquid-glass/lanes/typography/specimen";

export function GlassExpandableTextPreview() {
  return <TypeSpecimen title="Column depth">
    <GlassExpandableText lines={2} className="w-full min-w-0" moreLabel="Open the column" lessLabel="Fold the column">
      A good margin makes a page easier to read. Leave the edge clear and the eye knows exactly where to start. The same rule holds for a display set in glass: give the ink room, preserve the rhythm, and leave a visible way back.
    </GlassExpandableText>
  </TypeSpecimen>;
}
export default GlassExpandableTextPreview;
