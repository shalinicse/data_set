// components/Filters.js
import { useState } from "react";

export default function Filters({ aggregations, filters, setFilters }) {
  // Example: sectors, tags, formats
  const { sectors = [], tags = [], formats = [], geography = [] } = aggregations || {};

  const renderCheckbox = (label, value, key) => (
    <label key={key} className="flex items-center gap-2 text-sm mb-1 cursor-pointer hover:text-green-700">
      <input
        type="checkbox"
        checked={value.includes(label)}
        onChange={() => {
          const newValue = value.includes(label)
            ? value.filter((v) => v !== label)
            : [...value, label];
          setFilters({ [key]: newValue, page: 1 });
        }}
        className="form-checkbox h-4 w-4 text-green-600 rounded focus:ring-0"
      />
      {label}
    </label>
  );

  return (
    <aside className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm sticky top-6">
      {/* Geography Filter */}
      {geography.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold mb-2 text-gray-700">Geography</h4>
          <div className="flex flex-col">
            {geography.map((g) => renderCheckbox(g, filters.Geography ? [filters.Geography] : [], "Geography"))}
          </div>
        </div>
      )}

      {/* Sectors Filter */}
      {sectors.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold mb-2 text-gray-700">Sectors</h4>
          <div className="flex flex-col">
            {sectors.map((s) => renderCheckbox(s, filters.sectors ? [filters.sectors] : [], "sectors"))}
          </div>
        </div>
      )}

      {/* Tags Filter */}
      {tags.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold mb-2 text-gray-700">Tags</h4>
          <div className="flex flex-col">
            {tags.map((t) => renderCheckbox(t, filters.tags ? [filters.tags] : [], "tags"))}
          </div>
        </div>
      )}

      {/* Formats Filter */}
      {formats.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold mb-2 text-gray-700">Formats</h4>
          <div className="flex flex-col">
            {formats.map((f) => renderCheckbox(f, filters.formats ? [filters.formats] : [], "formats"))}
          </div>
        </div>
      )}
    </aside>
  );
}
