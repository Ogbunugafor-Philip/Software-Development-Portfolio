export function DonutChart() {
  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row">
      <div
        role="img"
        aria-label="Membership distribution chart"
        className="grid h-44 w-44 shrink-0 place-items-center rounded-full"
        style={{
          background:
            "conic-gradient(#d97706 0 46%, #0f172a 46% 74%, #38bdf8 74% 91%, #cbd5e1 91%)",
        }}
      >
        <div className="grid h-28 w-28 place-items-center rounded-full bg-card text-center">
          <span>
            <strong className="block font-heading text-xl">4,286</strong>
            <small className="text-muted-foreground">Members</small>
          </span>
        </div>
      </div>
      <ul className="w-full space-y-3 text-xs">
        {[
          ["Adults", "46%", "bg-amber-600"],
          ["Youth", "28%", "bg-navy"],
          ["Children", "17%", "bg-sky-400"],
          ["Seniors", "9%", "bg-slate-300"],
        ].map(([label, value, color]) => (
          <li key={label} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
            <span className="flex-1 text-muted-foreground">{label}</span>
            <strong>{value}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
