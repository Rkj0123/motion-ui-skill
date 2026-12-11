"use client";

import React from "react";
import { GlassIosSearchBar as IosSearchBar } from "../../liquid-glass/glass-ios-search-bar";

export function GlassIosSearchBarPreview() {
  const [query, setQuery] = React.useState("");
  return (
    <div className="flex min-h-[160px] w-full items-center justify-center p-6 bg-background text-foreground">
      <div className="w-full max-w-md">
        <IosSearchBar value={query} onChange={setQuery} />
      </div>
    </div>
  );
}
