// components/DataCard.js
import { FileText, BarChart2 } from "lucide-react";

export default function DataCard({ item }) {
  const formatIcons = {
    CSV: FileText,
    XLS: FileText,
    GEOJSON: FileText,
    API: FileText,
    "With Charts": BarChart2,
  };

  return (
    <article className="border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-lg transition duration-300 flex flex-col h-full bg-white cursor-pointer hover:scale-105">
      {/* Thumbnail / Icon */}
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center text-gray-400 text-2xl">
          📄
        </div>
      </div>

      {/* Title and Organization */}
      <header className="mb-2">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
          {item?.title || "Untitled dataset"}
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          {item?.organization?.name || "Unknown"}
          {item?.geography && ` • ${item.geography}`}
        </p>
      </header>

      {/* Description */}
      <p className="text-sm text-gray-700 mb-4 line-clamp-3 flex-grow">
        {item?.description ||
          "No description available. Natural and man-made environmental resources…"}
      </p>

      {/* Formats */}
      <div className="flex flex-wrap gap-2 mb-2">
        {item?.formats?.slice(0, 3).map((f) => {
          const Icon = formatIcons[f] || FileText;
          return (
            <div
              key={f}
              className="flex items-center gap-1 text-gray-600 border border-gray-300 rounded px-2 py-0.5 text-xs"
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{f}</span>
            </div>
          );
        })}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-auto">
        {item?.tags?.slice(0, 3).map((t) => (
          <span
            key={t}
            className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium"
          >
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}
