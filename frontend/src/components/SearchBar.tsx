"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";
import { tools } from "@/data/tools";

interface SearchBarProps {
  placeholder?: string;
  className?: string;
}

export function SearchBar({
  placeholder = "Search calculators, tools, and guides...",
  className,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof tools>([]);
  const [showResults, setShowResults] = useState(false);
  const router = useRouter();

  function handleSearch(value: string) {
    setQuery(value);
    if (value.trim().length < 2) {
      setResults([]);
      setShowResults(false);
      return;
    }
    const lower = value.toLowerCase();
    const matched = tools.filter(
      (t) =>
        t.title.toLowerCase().includes(lower) ||
        t.description.toLowerCase().includes(lower) ||
        t.categoryLabel.toLowerCase().includes(lower)
    );
    setResults(matched.slice(0, 6));
    setShowResults(true);
  }

  function navigateTo(route: string) {
    setShowResults(false);
    setQuery("");
    router.push(route);
  }

  return (
    <div className={`relative ${className || ""}`}>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted"
          aria-hidden
        />
        <input
          type="search"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => query.length >= 2 && setShowResults(true)}
          onBlur={() => setTimeout(() => setShowResults(false), 200)}
          placeholder={placeholder}
          className="w-full rounded-xl border border-border bg-white py-3.5 pl-12 pr-4 text-sm shadow-sm transition-all duration-200 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:shadow-md"
          aria-label="Search tools"
        />
      </div>

      {showResults && results.length > 0 && (
        <ul className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-border bg-white shadow-lg ring-1 ring-black/5">
          {results.map((tool) => (
            <li key={tool.id}>
              <button
                type="button"
                className="flex w-full flex-col border-b border-border px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-surface-alt"
                onMouseDown={() => navigateTo(tool.route)}
              >
                <span className="text-sm font-medium text-text">{tool.title}</span>
                <span className="text-xs text-text-muted">{tool.categoryLabel}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
