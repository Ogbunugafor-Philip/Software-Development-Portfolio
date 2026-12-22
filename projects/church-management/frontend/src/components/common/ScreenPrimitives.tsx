import {
  ChevronDown,
  Download,
  Filter,
  Plus,
  Search,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  description,
  action = "Add new",
  onAction,
}: {
  eyebrow: string;
  title: string;
  description: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-1 font-heading text-2xl font-bold sm:text-3xl">{title}</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{description}</p>
      </div>
      <button
        type="button"
        onClick={onAction}
        className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-accent px-4 text-sm font-semibold text-accent-foreground shadow-sm"
      >
        <Plus className="h-4 w-4" />
        {action}
      </button>
    </div>
  );
}

export function FilterBar({
  placeholder = "Search records…",
  filters = ["All records", "Active"],
}: {
  placeholder?: string;
  filters?: string[];
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 sm:flex-row">
      <label className="flex h-10 min-w-0 flex-1 items-center gap-2 rounded-xl border border-border bg-background px-3">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          type="search"
          placeholder={placeholder}
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </label>
      <div className="flex gap-2 overflow-x-auto">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-border px-3 text-xs font-semibold text-muted-foreground hover:bg-muted"
          >
            <Filter className="h-3.5 w-3.5" />
            {filter}
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        ))}
        <button
          type="button"
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl border border-border px-3 text-xs font-semibold text-muted-foreground hover:bg-muted"
        >
          <Download className="h-3.5 w-3.5" />
          Export
        </button>
      </div>
    </div>
  );
}

const statusColors: Record<string, string> = {
  active: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  approved: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  paid: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  completed: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  healthy: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  pending: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  scheduled: "bg-sky-500/10 text-sky-700 dark:text-sky-400",
  low: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  inactive: "bg-slate-500/10 text-slate-600 dark:text-slate-400",
  overdue: "bg-red-500/10 text-red-700 dark:text-red-400",
  critical: "bg-red-500/10 text-red-700 dark:text-red-400",
};

export function StatusBadge({ children }: { children: string }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold capitalize ${
        statusColors[children.toLowerCase()] ??
        "bg-violet-500/10 text-violet-700 dark:text-violet-400"
      }`}
    >
      {children}
    </span>
  );
}

export function StatCard({
  label,
  value,
  detail,
  icon: Icon,
  tone = "bg-accent/10 text-accent",
}: {
  label: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  tone?: string;
}) {
  return (
    <article className="rounded-2xl border border-border bg-card p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <p className="mt-2 font-heading text-2xl font-bold">{value}</p>
        </div>
        <span className={`rounded-xl p-3 ${tone}`}>
          <Icon className="h-5 w-5" />
        </span>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">{detail}</p>
    </article>
  );
}

export function Panel({
  title,
  description,
  children,
  action,
}: {
  title: string;
  description?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border bg-card shadow-sm">
      <div className="flex items-start justify-between gap-3 border-b border-border p-5">
        <div>
          <h2 className="font-heading text-base font-bold">{title}</h2>
          {description && (
            <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

export function DataTable({
  columns,
  rows,
}: {
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-left">
          <thead className="bg-muted/70">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="whitespace-nowrap px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="transition hover:bg-muted/40">
                {row.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-4 py-3 text-sm">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground">
        <span>Showing {rows.length} preview records</span>
        <div className="flex gap-1">
          <button className="rounded-lg border border-border px-3 py-1.5">Previous</button>
          <button className="rounded-lg bg-primary px-3 py-1.5 text-primary-foreground">
            1
          </button>
          <button className="rounded-lg border border-border px-3 py-1.5">Next</button>
        </div>
      </div>
    </div>
  );
}

export function RowActions() {
  return (
    <div className="flex gap-2">
      <button className="text-xs font-bold text-accent hover:underline">View</button>
      <button className="text-xs font-bold text-muted-foreground hover:text-foreground">
        Edit
      </button>
    </div>
  );
}
