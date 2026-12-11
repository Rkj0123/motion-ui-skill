"use client";

import React from "react";
import { GlassSearchField as SearchField } from "../../liquid-glass/glass-search-field";

export function GlassSearchFieldPreview() {
  const [query, setQuery] = React.useState("");
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <SearchField label="Search components" value={query} onValueChange={setQuery} />
      </div>
    </div>
  );
}
