"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { CurrencyInfo } from "@/data/currencies";
import { cn } from "@/lib/utils";

interface SearchableCurrencySelectProps {
  label: string;
  value: string;
  currencies: CurrencyInfo[];
  onChange: (code: string) => void;
}

export function SearchableCurrencySelect({
  label,
  value,
  currencies,
  onChange,
}: SearchableCurrencySelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const selected = currencies.find((c) => c.code === value);

  const filtered = currencies.filter((c) => {
    const q = query.toLowerCase();
    return (
      c.code.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.country.toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative space-y-2">
      <label className="block text-sm font-medium text-text">{label}</label>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between rounded-xl border border-border bg-white px-4 py-2.5 text-left text-sm shadow-sm transition-all duration-200 hover:border-brand-300 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2 truncate">
          {selected ? (
            <>
              <span aria-hidden>{selected.flag}</span>
              <span className="font-medium">{selected.code}</span>
              <span className="hidden truncate text-text-muted sm:inline">— {selected.name}</span>
            </>
          ) : (
            <span className="text-text-muted">Select currency</span>
          )}
        </span>
        <ChevronDown className={cn("h-4 w-4 shrink-0 text-text-muted transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute z-30 mt-1 w-full overflow-hidden rounded-xl border border-border bg-white shadow-lg">
          <div className="border-b border-border p-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search currency..."
                className="w-full rounded-lg border border-border py-2 pl-9 pr-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                autoFocus
              />
            </div>
          </div>
          <ul className="max-h-60 overflow-y-auto" role="listbox">
            {filtered.length === 0 ? (
              <li className="px-4 py-3 text-sm text-text-muted">No currencies found</li>
            ) : (
              filtered.map((c) => (
                <li key={c.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={c.code === value}
                    className={cn(
                      "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm transition-colors hover:bg-brand-50",
                      c.code === value && "bg-brand-50"
                    )}
                    onClick={() => {
                      onChange(c.code);
                      setOpen(false);
                      setQuery("");
                    }}
                  >
                    <span className="text-lg" aria-hidden>{c.flag}</span>
                    <span className="min-w-[3rem] font-semibold text-text">{c.code}</span>
                    <span className="flex-1 truncate text-text-muted">{c.name}</span>
                    <span className="hidden text-xs text-text-muted sm:inline">{c.country}</span>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
