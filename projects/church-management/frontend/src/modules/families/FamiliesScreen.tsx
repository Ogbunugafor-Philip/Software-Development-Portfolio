import { Home, Link2, Phone, UserRound } from "lucide-react";

import {
  DataTable,
  FilterBar,
  PageHeader,
  Panel,
  RowActions,
  StatusBadge,
} from "../../components/common/ScreenPrimitives";

const families = [
  ["F-01134", "Obi Family", "Ifeanyi Obi", "6 members", "Holy Family", "Active"],
  ["F-01133", "Okafor Family", "Chukwudi Okafor", "4 members", "St. Michael", "Active"],
  ["F-01132", "Nwosu Family", "Grace Nwosu", "3 members", "St. Jude", "Pending"],
  ["F-01131", "Eze Family", "Chinedu Eze", "5 members", "Sacred Heart", "Active"],
];

export function FamiliesScreen() {
  return (
    <>
      <PageHeader eyebrow="People" title="Family directory" description="Connect parishioners into household units and maintain pastoral contact details." action="Create family" />
      <FilterBar placeholder="Search family, household head, or zone…" filters={["Pastoral zone", "Family status"]} />
      <div className="grid gap-5 xl:grid-cols-[1.4fr_.6fr]">
        <DataTable
          columns={["Family ID", "Family", "Household head", "Size", "Zone", "Status", "Actions"]}
          rows={families.map(([id, family, head, size, zone, status]) => [
            <span key={id} className="font-mono text-xs">{id}</span>,
            <strong key={family}>{family}</strong>, head, size, zone,
            <StatusBadge key={status}>{status}</StatusBadge>,
            <RowActions key={`${id}-actions`} />,
          ])}
        />
        <div className="space-y-5">
          <Panel title="Head of household" description="Obi Family">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-accent/10 p-3 text-accent"><UserRound className="h-6 w-6" /></span>
              <div><strong>Ifeanyi Obi</strong><p className="text-xs text-muted-foreground">Primary contact · F-01134</p></div>
            </div>
            <div className="mt-4 space-y-2 text-sm text-muted-foreground">
              <p className="flex gap-2"><Phone className="h-4 w-4" />0902 113 8201</p>
              <p className="flex gap-2"><Home className="h-4 w-4" />12 Barracks Road, Enugu</p>
            </div>
          </Panel>
          <Panel title="Linked members" description="6 parishioners in this family">
            <ul className="space-y-3">
              {[
                ["Ifeanyi Obi", "Household head"],
                ["Ngozi Obi", "Spouse"],
                ["Somto Obi", "Child"],
                ["Chiamaka Obi", "Child"],
              ].map(([name, relation]) => (
                <li key={name} className="flex items-center gap-3 rounded-xl bg-muted/50 p-3">
                  <Link2 className="h-4 w-4 text-accent" />
                  <span className="flex-1 text-sm font-semibold">{name}</span>
                  <span className="text-xs text-muted-foreground">{relation}</span>
                </li>
              ))}
            </ul>
            <button className="mt-4 w-full rounded-xl border border-dashed border-accent/50 py-2 text-xs font-bold text-accent">Link another member</button>
          </Panel>
        </div>
      </div>
    </>
  );
}
