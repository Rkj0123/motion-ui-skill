"use client";

import { FilterSortDropdown } from "@/components/liquid-glass/glass-filter-sort";

export function FilterSortDropdownDemo() {
  return (
    <div className="flex items-center justify-center p-6">
      <FilterSortDropdown />
    </div>
  );
}
export { FilterSortDropdownDemo as GlassFilterSortPreview };
export default FilterSortDropdownDemo;
