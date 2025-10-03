// components/Pagination.js

export default function Pagination({ page, size, total, onPageChange }) {
  const totalPages = Math.max(1, Math.ceil((total || 0) / size));
  const goto = (p) => onPageChange(Math.min(totalPages, Math.max(1, p)));

  return (
    <nav aria-label="Pagination" className="flex items-center gap-2">
      <button
        onClick={() => goto(page - 1)}
        disabled={page <= 1}
        className="px-3 py-1 border rounded"
      >
        Prev
      </button>
      <span className="text-sm">
        Page <strong>{page}</strong> of {totalPages}
      </span>
      <button
        onClick={() => goto(page + 1)}
        disabled={page >= totalPages}
        className="px-3 py-1 border rounded"
      >
        Next
      </button>
    </nav>
  );
}
