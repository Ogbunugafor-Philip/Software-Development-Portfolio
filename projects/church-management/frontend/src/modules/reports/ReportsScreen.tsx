import { CircleDollarSign, Download, HeartHandshake, TrendingUp, Users } from "lucide-react";

import { BarChart, DonutChart, TrendChart } from "../../components/charts";
import {
  PageHeader,
  Panel,
  StatCard,
} from "../../components/common/ScreenPrimitives";

export function ReportsScreen() {
  return (
    <>
      <PageHeader eyebrow="Insights" title="Reports & analytics" description="Review membership, sacramental, financial, and operational trends across the parish." action="Create report" />
      <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total members" value="4,286" detail="+3.2% year to date" icon={Users} />
        <StatCard label="Family units" value="1,134" detail="+42 since January" icon={HeartHandshake} tone="bg-violet-500/10 text-violet-600" />
        <StatCard label="Sacraments YTD" value="299" detail="Across four registers" icon={TrendingUp} tone="bg-sky-500/10 text-sky-600" />
        <StatCard label="Net income YTD" value="₦36.8m" detail="18% above forecast" icon={CircleDollarSign} tone="bg-emerald-500/10 text-emerald-600" />
      </div>
      <div className="grid gap-5 xl:grid-cols-[1.35fr_.65fr]">
        <Panel title="Membership growth" description="New registrations and active membership, 2026" action={<button className="flex items-center gap-1 text-xs font-bold text-accent"><Download className="h-4 w-4" />Export</button>}>
          <TrendChart />
        </Panel>
        <Panel title="Member distribution" description="Current age group profile">
          <DonutChart />
        </Panel>
        <Panel title="Sacramental activity" description="Monthly completed records">
          <BarChart />
        </Panel>
        <Panel title="Report library" description="Frequently used summaries">
          <ul className="space-y-2">
            {["Monthly pastoral report", "Financial stewardship summary", "Sacramental register extract", "Organization participation report"].map((report) => (
              <li key={report}><button className="flex w-full items-center justify-between rounded-xl border border-border p-3 text-left text-xs font-semibold hover:border-accent hover:bg-accent/5"><span>{report}</span><Download className="h-4 w-4 text-muted-foreground" /></button></li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
