// pages/index.js
import { useEffect, useState } from "react";
import useDebounce from "../helpers";
import { fetchDatasets } from "../api";
import Toggle from "../components/Toggle";
import DataCard from "../components/DataCard";
import DataItem from "../components/DataItem";
import Pagination from "../components/Pagination";
import Filters from "../components/Filters";

export default function Home() {
  const [filters, setFilters] = useState({
    query: "",
    Geography: "",
    sectors: "",
    tags: "",
    formats: "",
    page: 1,
    size: 9,
    sort: "recent",
    order: "desc",
  });
  const [data, setData] = useState({ results: [], total: 0, aggregations: {} });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [view, setView] = useState("card");

  const debouncedQuery = useDebounce(filters?.query, 450);

  useEffect(() => {
    let isMounted = true;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const resp = await fetchDatasets({
          query: debouncedQuery,
          geography: filters?.Geography,
          sectors: filters?.sectors,
          tags: filters?.tags,
          formats: filters?.formats,
          page: filters?.page,
          size: filters?.size,
          sort: filters?.sort,
          order: filters?.order,
        });
        if (!isMounted) return;
        setData({
          results: resp?.results || [],
          total: resp?.total || 0,
          aggregations: resp?.aggregations || {},
        });
      } catch (err) {
        console.error(err);
        if (isMounted) setError(err.message || "Failed to load");
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    load();
    return () => {
      isMounted = false;
    };
  }, [
    debouncedQuery,
    filters?.Geography,
    filters?.sectors,
    filters?.tags,
    filters?.formats,
    filters?.page,
    filters?.size,
    filters?.sort,
    filters?.order,
  ]);

  // Handlers
  const onSearchChange = (e) =>
    setFilters((prev) => ({ ...prev, query: e?.target?.value, page: 1 }));
  const onPageChange = (p) => setFilters((prev) => ({ ...prev, page: p }));

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      <header className="mb-6 max-w-[1280px] mx-auto">
        <h1 className="text-2xl font-bold text-gray-800">Datasets</h1>
        <p className="text-sm text-gray-600">
          Browse public datasets — search, filter, and sort.
        </p>
      </header>

      <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="w-full lg:w-72">
          <Filters
            aggregations={data?.aggregations}
            filters={filters}
            setFilters={(newf) => setFilters((prev) => ({ ...prev, ...newf }))}
          />
        </div>

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          {/* Search + View Toggle */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <input
                value={filters?.query}
                onChange={onSearchChange}
                placeholder="Search datasets (e.g., Floods, Assam)"
                className="px-3 py-2 border border-gray-300 rounded-lg shadow-sm w-full sm:w-80 focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-green-500"
              />
              <select
                value={filters?.size}
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    size: Number(e?.target?.value),
                    page: 1,
                  }))
                }
                className="px-2 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none"
              >
                <option value={9}>9 / page</option>
                <option value={18}>18 / page</option>
                <option value={36}>36 / page</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <Toggle view={view} setView={setView} />
            </div>
          </div>

          {/* Content */}
          {loading && <div className="p-6 text-center text-gray-500">Loading…</div>}
          {error && (
            <div className="p-4 bg-red-100 text-red-800 rounded">{error}</div>
          )}

          {!loading && !error && (
            <>
              {/* Grid/List */}
              <div
                className={
                  view === "card"
                    ? "grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
                    : "flex flex-col gap-2"
                }
              >
                {data?.results?.length === 0 ? (
                  <div className="p-6 text-gray-500">No results found.</div>
                ) : (
                  data?.results?.map((item) =>
                    view === "card" ? (
                      <DataCard key={item?.id || item?.title} item={item} />
                    ) : (
                      <DataItem key={item?.id || item?.title} item={item} />
                    )
                  )
                )}
              </div>

              {/* Pagination */}
              <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Pagination
                  page={filters?.page}
                  size={filters?.size}
                  total={data?.total}
                  onPageChange={onPageChange}
                />
                <div className="text-sm text-gray-600">
                  Showing {(data?.results || [])?.length} of {data?.total} results
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
