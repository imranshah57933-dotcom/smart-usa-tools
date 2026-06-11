"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Tool } from "@/data/tools";
import { cn } from "@/lib/utils";

interface NavDropdownProps {
  label: string;
  href: string;
  items: Tool[];
  accentClass?: string;
}

export function NavDropdown({ label, href, items, accentClass = "bg-brand-600" }: NavDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={cn(
          "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
          open ? "bg-brand-50 text-brand-700" : "text-text-muted hover:bg-surface-alt hover:text-text"
        )}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="true"
      >
        {label}
        <ChevronDown
          className={cn("h-4 w-4 transition-transform duration-200", open && "rotate-180")}
          aria-hidden
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-50 pt-2">
          <div className="w-72 overflow-hidden rounded-xl border border-border bg-white shadow-xl ring-1 ring-black/5">
            <div className={cn("px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-white", accentClass)}>
              {label}
            </div>
            <div className="max-h-80 overflow-y-auto py-1">
              {items.map((tool) => {
                const Icon = tool.icon;
                return (
                  <Link
                    key={tool.id}
                    href={tool.route}
                    className="flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-brand-50"
                    onClick={() => setOpen(false)}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="font-medium text-text">{tool.title}</span>
                  </Link>
                );
              })}
            </div>
            <div className="border-t border-border bg-surface-alt px-4 py-2.5">
              <Link
                href={href}
                className="text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
                onClick={() => setOpen(false)}
              >
                View all {label} →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

interface MobileNavDropdownProps {
  label: string;
  href: string;
  items: Tool[];
  onNavigate: () => void;
}

export function MobileNavDropdown({ label, href, items, onNavigate }: MobileNavDropdownProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-white">
      <button
        type="button"
        className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-medium text-text"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
      >
        {label}
        <ChevronDown
          className={cn("h-4 w-4 text-text-muted transition-transform", expanded && "rotate-180")}
          aria-hidden
        />
      </button>
      {expanded && (
        <div className="border-t border-border bg-surface-alt px-2 py-2">
          {items.map((tool) => (
            <Link
              key={tool.id}
              href={tool.route}
              className="block rounded-lg px-3 py-2 text-sm text-text-body transition-colors hover:bg-white hover:text-brand-700"
              onClick={onNavigate}
            >
              {tool.title}
            </Link>
          ))}
          <Link
            href={href}
            className="mt-1 block rounded-lg px-3 py-2 text-sm font-semibold text-brand-600"
            onClick={onNavigate}
          >
            View all →
          </Link>
        </div>
      )}
    </div>
  );
}
