"use client";

import { GlassAutocomplete as Autocomplete, type AutocompleteItem } from "../../liquid-glass/glass-autocomplete";

const COUNTRIES: AutocompleteItem[] = [
  { id: "us", label: "United States", category: "North America" },
  { id: "ca", label: "Canada", category: "North America" },
  { id: "de", label: "Germany", category: "Europe" },
  { id: "fr", label: "France", category: "Europe" },
  { id: "jp", label: "Japan", category: "Asia" },
  { id: "in", label: "India", category: "Asia" },
];

export function GlassAutocompletePreview() {
  return (
    <div className="p-8">
      <Autocomplete
        items={COUNTRIES}
        placeholder="Select destination..."
        onChange={(item) => console.log("Selected:", item)}
      />
    </div>
  );
}