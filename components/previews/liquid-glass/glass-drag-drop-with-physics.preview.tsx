"use client";

import { GlassDragDropWithPhysics } from "../../liquid-glass/glass-drag-drop-with-physics";

export function GlassDragDropWithPhysicsPreview() {
  return (
    <div className="flex items-center justify-center p-2 sm:p-8 min-w-0 max-w-full w-full">
      <GlassDragDropWithPhysics className="min-w-0 max-w-full"
        title="Implement View Transitions"
        category="Frontend"
        onDropInZone={(zone) => console.log("Dropped into zone:", zone)}
      />
    </div>
  );
}
export default GlassDragDropWithPhysicsPreview;
