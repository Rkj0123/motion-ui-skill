"use client";

import React from "react";
import { GlassChipGroup as ChipGroup } from "../../liquid-glass/glass-chip-group";

export function GlassChipGroupPreview() {
  const [selected, setSelected] = React.useState<string[]>(["design"]);
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <ChipGroup
          label="Topics"
          options={[{ value: "design", label: "Design" }, { value: "code", label: "Code" }]}
          value={selected}
          onValueChange={setSelected}
        />
      </div>
    </div>
  );
}
