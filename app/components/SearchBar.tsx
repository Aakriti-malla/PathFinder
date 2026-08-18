"use client";

import { useState } from "react";

type SearchResult = {
  type: string;
  id: string;
  name: string;
  category: string;
};

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch(value: string) {
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `/api/search?q=${encodeURIComponent(value)}`,
      );

      const data = await response.json();

      setResults(data.success ? data.data : []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative mx-auto mt-8 max-w-2xl">
      <div className="flex items-center rounded-2xl border border-slate-200 bg-white px-4 shadow-sm focus-within:border-slate-400">
        <span className="mr-3 text-slate-400">⌕</span>

        <input
          value={query}
          onChange={(event) => handleSearch(event.target.value)}
          placeholder="Search careers or skills..."
          className="h-14 w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
        />
      </div>

      {(loading || results.length > 0 || query) && (
        <div className="absolute left-0 right-0 top-18 z-10 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
          {loading && (
            <div className="px-5 py-4 text-sm text-slate-500">Searching...</div>
          )}

          {!loading && results.length === 0 && query && (
            <div className="px-5 py-4 text-sm text-slate-500">
              No results found.
            </div>
          )}

          {!loading &&
            results.map((result) => (
              <a
                key={`${result.type}-${result.id}`}
                href={
                  result.type === "Role"
                    ? `/roles/${result.id}`
                    : `/explore?skill=${result.id}`
                }
                className="flex items-center justify-between border-b border-slate-100 px-5 py-4 last:border-0 hover:bg-slate-50"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {result.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {result.category}
                  </p>
                </div>

                <span className="text-xs text-slate-400">{result.type}</span>
              </a>
            ))}
        </div>
      )}
    </div>
  );
}
