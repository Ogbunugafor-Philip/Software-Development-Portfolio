export function BarChart({
  values = [42, 68, 51, 82, 65, 91, 74],
  labels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
}: {
  values?: number[];
  labels?: string[];
}) {
  return (
    <div
      className="flex h-56 items-end gap-2 sm:gap-4"
      role="img"
      aria-label="Bar chart preview"
    >
      {values.map((value, index) => (
        <div key={labels[index]} className="flex h-full flex-1 flex-col justify-end gap-2">
          <div className="group relative flex flex-1 items-end rounded-t-lg bg-muted">
            <div
              className="w-full rounded-t-lg bg-accent transition hover:bg-amber-500"
              style={{ height: `${value}%` }}
            >
              <span className="sr-only">{value} percent</span>
            </div>
          </div>
          <span className="text-center text-[10px] font-medium text-muted-foreground">
            {labels[index]}
          </span>
        </div>
      ))}
    </div>
  );
}
