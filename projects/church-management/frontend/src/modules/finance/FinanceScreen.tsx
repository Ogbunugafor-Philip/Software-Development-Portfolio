import { ArrowDownLeft, ArrowUpRight, CircleDollarSign, WalletCards } from "lucide-react";

import {
  DataTable,
  FilterBar,
  PageHeader,
  Panel,
  RowActions,
  StatCard,
  StatusBadge,
} from "../../components/common/ScreenPrimitives";

export function FinanceScreen() {
  const transactions = [
    ["TXN-00842", "Sunday offering", "Parish church", "Income", "₦482,500", "20 Jul 2026", "Paid"],
    ["TXN-00841", "Generator maintenance", "Facilities", "Expense", "₦125,000", "19 Jul 2026", "Approved"],
    ["TXN-00840", "CWO monthly dues", "CWO", "Income", "₦218,000", "18 Jul 2026", "Paid"],
    ["TXN-00839", "Choir equipment", "Liturgy", "Expense", "₦86,400", "17 Jul 2026", "Pending"],
  ];
  return (
    <>
      <PageHeader eyebrow="Stewardship" title="Finance ledger" description="Monitor parish and society income, expenses, approvals, and reconciliations." action="New transaction" />
      <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Available balance" value="₦12.84m" detail="Across 6 accounts" icon={WalletCards} />
        <StatCard label="Income this month" value="₦8.42m" detail="+7.8% from June" icon={ArrowDownLeft} tone="bg-emerald-500/10 text-emerald-600" />
        <StatCard label="Expenses this month" value="₦3.16m" detail="38% of monthly income" icon={ArrowUpRight} tone="bg-red-500/10 text-red-600" />
        <StatCard label="Awaiting approval" value="₦486k" detail="7 transaction requests" icon={CircleDollarSign} tone="bg-amber-500/10 text-amber-600" />
      </div>
      <Panel title="Cash flow overview" description="July 2026 income against expenses">
        <div className="grid h-28 grid-cols-4 items-end gap-3 sm:grid-cols-8">
          {[68, 42, 81, 53, 76, 48, 92, 61].map((value, index) => (
            <div key={index} className="flex h-full items-end gap-1">
              <span className="w-1/2 rounded-t bg-emerald-500" style={{ height: `${value}%` }} />
              <span className="w-1/2 rounded-t bg-red-400" style={{ height: `${Math.max(22, value - 28)}%` }} />
            </div>
          ))}
        </div>
        <div className="mt-3 flex gap-4 text-xs text-muted-foreground"><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-emerald-500" />Income</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-red-400" />Expense</span></div>
      </Panel>
      <div className="mt-5">
        <FilterBar placeholder="Search transaction ID, account, or description…" filters={["Church & society", "Transaction type", "Status"]} />
        <DataTable
          columns={["Reference", "Description", "Ledger", "Type", "Amount", "Date", "Status", "Actions"]}
          rows={transactions.map(([id, description, ledger, type, amount, date, status]) => [
            <span key={id} className="font-mono text-xs">{id}</span>,
            <strong key={description}>{description}</strong>, ledger,
            <span key={type} className={type === "Income" ? "text-emerald-600" : "text-red-600"}>{type}</span>,
            <strong key={amount}>{amount}</strong>, date,
            <StatusBadge key={status}>{status}</StatusBadge>,
            <RowActions key={`${id}-actions`} />,
          ])}
        />
      </div>
    </>
  );
}
