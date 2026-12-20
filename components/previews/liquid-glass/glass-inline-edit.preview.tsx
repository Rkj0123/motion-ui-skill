"use client";

import React from "react";
import { GlassInlineEdit as InlineEdit } from "../../liquid-glass/glass-inline-edit";

export function GlassInlineEditPreview() {
  const [name, setName] = React.useState("My project");
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <InlineEdit label="Project name" value={name} onSave={setName} />
      </div>
    </div>
  );
}
