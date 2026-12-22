"use client";

import { FileText, Search, UserRound, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

const searchableItems = [
  { label: "Parishioners", detail: "Module", category: "Modules", icon: FileText },
  { label: "Sacrament records", detail: "Module", category: "Records", icon: FileText },
  { label: "Finance and offerings", detail: "Module", category: "Modules", icon: FileText },
  { label: "Chinedu Eze", detail: "P-00241", category: "Parishioners", icon: UserRound },
  { label: "Grace Nwosu", detail: "P-00418", category: "Parishioners", icon: UserRound },
  { label: "Baptism register", detail: "2026 records", category: "Records", icon: FileText },
];

export function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 0);
  }, [open]);

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return searchableItems;
    return searchableItems.filter((item) =>
      `${item.label} ${item.detail} ${item.category}`
        .toLowerCase()
        .includes(normalized),
    );
  }, [query]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-10 min-w-0 items-center gap-2 rounded-xl border border-border bg-muted/60 px-3 text-sm text-muted-foreground hover:border-accent/50 sm:w-64 lg:w-80"
        aria-label="Open global search"
      >
        <Search className="h-4 w-4 shrink-0" />
        <span className="hidden truncate sm:block">Search people and records</span>
        <kbd className="ml-auto hidden rounded border border-border bg-card px-1.5 py-0.5 text-[10px] font-semibold md:inline">
          Ctrl K
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-navy/70 px-3 pt-[12vh] backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Global search"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setOpen(false);
          }}
        >
          <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search parishioners, records, or modules…"
                className="h-14 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {results.length ? (
                results.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      type="button"
                      key={`${item.category}-${item.label}`}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left hover:bg-muted"
                    >
                      <span className="rounded-lg bg-accent/10 p-2 text-accent">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold">
                          {item.label}
                        </span>
                        <span className="block text-xs text-muted-foreground">
                          {item.detail}
                        </span>
                      </span>
                      <span className="text-[11px] font-medium text-muted-foreground">
                        {item.category}
                      </span>
                    </button>
                  );
                })
              ) : (
                <p className="px-3 py-10 text-center text-sm text-muted-foreground">
                  No matching people, records, or modules.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
