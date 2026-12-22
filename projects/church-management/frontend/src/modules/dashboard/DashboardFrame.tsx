import {
  ArrowRight,
  CalendarPlus,
  CircleDollarSign,
  FilePlus2,
  HeartHandshake,
  PackageCheck,
  UserPlus,
  Users,
} from "lucide-react";

const stats = [
  {
    label: "Total parishioners",
    value: "4,286",
    change: "+3.2% this month",
    icon: Users,
    color: "bg-sky-500/10 text-sky-600",
  },
  {
    label: "Active families",
    value: "1,134",
    change: "18 newly registered",
    icon: HeartHandshake,
    color: "bg-violet-500/10 text-violet-600",
  },
  {
    label: "Monthly offerings",
    value: "₦8.42m",
    change: "+7.8% vs last month",
    icon: CircleDollarSign,
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    label: "Inventory items",
    value: "862",
    change: "6 require attention",
    icon: PackageCheck,
    color: "bg-amber-500/10 text-amber-600",
  },
];

const shortcuts = [
  { label: "Add parishioner", detail: "Create a member record", icon: UserPlus },
  { label: "Record sacrament", detail: "Update the parish register", icon: FilePlus2 },
  { label: "Plan activity", detail: "Schedule a church event", icon: CalendarPlus },
];

const activity = [
  {
    title: "Baptism record approved",
    detail: "Fr. Michael approved record BAP-2026-0148.",
    time: "12 minutes ago",
    color: "bg-emerald-500",
  },
  {
    title: "New family registered",
    detail: "The Obi family was added by the records office.",
    time: "38 minutes ago",
    color: "bg-sky-500",
  },
  {
    title: "Offering report generated",
    detail: "June weekly offering summary is ready.",
    time: "2 hours ago",
    color: "bg-amber-500",
  },
  {
    title: "Inventory count updated",
    detail: "Parish hall equipment count was reconciled.",
    time: "Yesterday",
    color: "bg-violet-500",
  },
];

export function DashboardFrame() {
  return (
    <>
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold text-accent">Thursday, 23 July 2026</p>
          <h1 className="mt-1 font-heading text-2xl font-bold sm:text-3xl">
            Good afternoon, Parish Admin
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Here is today&apos;s parish operations overview.
          </p>
        </div>
        <button className="inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-accent px-4 text-sm font-semibold text-accent-foreground shadow-sm">
          View full report
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <section aria-labelledby="overview-title">
        <h2 id="overview-title" className="sr-only">
          Quick statistics
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <article
                key={stat.label}
                className="rounded-2xl border border-border bg-card p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-heading text-2xl font-bold">{stat.value}</p>
                  </div>
                  <span className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <p className="mt-4 text-xs font-medium text-muted-foreground">
                  {stat.change}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_.9fr]">
        <section
          aria-labelledby="shortcuts-title"
          className="rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <div className="mb-5">
            <h2 id="shortcuts-title" className="font-heading text-lg font-bold">
              Quick actions
            </h2>
            <p className="text-sm text-muted-foreground">
              Common parish administration tasks.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {shortcuts.map((shortcut) => {
              const Icon = shortcut.icon;
              return (
                <button
                  type="button"
                  key={shortcut.label}
                  className="group rounded-xl border border-border p-4 text-left transition hover:border-accent/40 hover:bg-accent/5"
                >
                  <span className="mb-4 inline-flex rounded-lg bg-muted p-2.5 text-foreground group-hover:bg-accent group-hover:text-accent-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="block text-sm font-bold">{shortcut.label}</span>
                  <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                    {shortcut.detail}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section
          aria-labelledby="activity-title"
          className="row-span-2 rounded-2xl border border-border bg-card p-5 sm:p-6"
        >
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 id="activity-title" className="font-heading text-lg font-bold">
                Recent activity
              </h2>
              <p className="text-sm text-muted-foreground">Latest system updates.</p>
            </div>
            <button className="text-xs font-bold text-accent hover:underline">
              View all
            </button>
          </div>
          <ol className="space-y-5">
            {activity.map((item, index) => (
              <li key={item.title} className="relative flex gap-3">
                {index < activity.length - 1 && (
                  <span className="absolute left-[5px] top-4 h-[calc(100%+12px)] w-px bg-border" />
                )}
                <span
                  className={`relative mt-1.5 h-3 w-3 shrink-0 rounded-full ring-4 ring-card ${item.color}`}
                />
                <span>
                  <span className="block text-sm font-semibold">{item.title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                    {item.detail}
                  </span>
                  <span className="mt-1 block text-[11px] font-medium text-muted-foreground">
                    {item.time}
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="overflow-hidden rounded-2xl bg-navy p-6 text-white">
          <div className="max-w-lg">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Sunday readiness
            </p>
            <h2 className="mt-2 font-heading text-xl font-bold">
              Three tasks need attention before the next service.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Review the liturgy schedule, confirm ministry rosters, and reconcile
              the weekly inventory checklist.
            </p>
            <button className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-400">
              Open checklist
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
