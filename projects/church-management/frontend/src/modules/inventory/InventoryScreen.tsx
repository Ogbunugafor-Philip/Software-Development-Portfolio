import { Boxes, PackageCheck, PackageX, TriangleAlert } from "lucide-react";

import {
  DataTable,
  FilterBar,
  PageHeader,
  Panel,
  RowActions,
  StatCard,
  StatusBadge,
} from "../../components/common/ScreenPrimitives";

export function InventoryScreen() {
  const assets = [
    ["AST-0182", "Wireless microphones", "Audio equipment", "8", "Vestry store", "Healthy"],
    ["AST-0164", "Communion wafers", "Liturgical supplies", "12 boxes", "Sacristy", "Low"],
    ["AST-0148", "Plastic chairs", "Furniture", "286", "Parish hall", "Healthy"],
    ["AST-0097", "Generator fuel", "Utilities", "18 litres", "Utility store", "Critical"],
  ];
  return (
    <>
      <PageHeader eyebrow="Operations" title="Assets & inventory" description="Track parish property, consumable stock, locations, and replenishment levels." action="Add inventory item" />
      <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Tracked assets" value="862" detail="Across 14 locations" icon={Boxes} />
        <StatCard label="Healthy stock" value="794" detail="92% of all items" icon={PackageCheck} tone="bg-emerald-500/10 text-emerald-600" />
        <StatCard label="Low stock" value="42" detail="Reorder recommended" icon={TriangleAlert} tone="bg-amber-500/10 text-amber-600" />
        <StatCard label="Unavailable" value="26" detail="Awaiting replacement" icon={PackageX} tone="bg-red-500/10 text-red-600" />
      </div>
      <Panel title="Reorder alerts" description="Items at or below configured thresholds">
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            ["Communion wafers", "12 boxes left", "Order 20 boxes"],
            ["Altar candles", "8 packs left", "Order 12 packs"],
            ["Generator fuel", "18 litres left", "Order 100 litres"],
          ].map(([name, stock, action]) => (
            <div key={name} className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
              <div className="flex items-center gap-2 text-amber-600"><TriangleAlert className="h-4 w-4" /><strong className="text-sm">{name}</strong></div>
              <p className="mt-2 text-xs text-muted-foreground">{stock}</p>
              <button className="mt-3 text-xs font-bold text-accent">{action} →</button>
            </div>
          ))}
        </div>
      </Panel>
      <div className="mt-5">
        <FilterBar placeholder="Search asset ID, item, or location…" filters={["Category", "Location", "Stock status"]} />
        <DataTable
          columns={["Asset ID", "Item", "Category", "Quantity", "Location", "Stock status", "Actions"]}
          rows={assets.map(([id, item, category, quantity, location, status]) => [
            <span key={id} className="font-mono text-xs">{id}</span>,
            <strong key={item}>{item}</strong>, category, quantity, location,
            <StatusBadge key={status}>{status}</StatusBadge>,
            <RowActions key={`${id}-actions`} />,
          ])}
        />
      </div>
    </>
  );
}
