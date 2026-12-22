"use client";

import { Award, Download, FileCheck2 } from "lucide-react";
import { useState } from "react";

import {
  DataTable,
  FilterBar,
  PageHeader,
  Panel,
  RowActions,
  StatusBadge,
} from "../../components/common/ScreenPrimitives";

const register = [
  ["BAP-2026-148", "Baptism", "Chisom Okeke", "20 Jul 2026", "Fr. Michael", "Approved"],
  ["COM-2026-092", "Communion", "Kamsi Eze", "13 Jul 2026", "Fr. John", "Completed"],
  ["CON-2026-041", "Confirmation", "Adaobi Nwosu", "06 Jul 2026", "Bishop Peter", "Approved"],
  ["MAT-2026-018", "Matrimony", "Obinna & Grace", "02 Aug 2026", "Fr. Michael", "Scheduled"],
];

export function SacramentsScreen() {
  const [certificateOpen, setCertificateOpen] = useState(false);
  return (
    <>
      <PageHeader eyebrow="Ministry records" title="Sacramental register" description="Maintain canonical records for Baptism, Communion, Confirmation, and Matrimony." action="Record sacrament" />
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {["Baptism · 148", "Communion · 92", "Confirmation · 41", "Matrimony · 18"].map((item) => (
          <button key={item} className="rounded-xl border border-border bg-card p-4 text-left text-sm font-bold hover:border-accent">{item}</button>
        ))}
      </div>
      <FilterBar placeholder="Search certificate no., member, or minister…" filters={["Sacrament type", "Year", "Status"]} />
      <DataTable
        columns={["Certificate", "Sacrament", "Recipient(s)", "Date", "Minister", "Status", "Actions"]}
        rows={register.map(([id, type, recipient, date, minister, status]) => [
          <button key={id} onClick={() => setCertificateOpen(true)} className="font-mono text-xs font-bold text-accent">{id}</button>,
          type, <strong key={recipient}>{recipient}</strong>, date, minister,
          <StatusBadge key={status}>{status}</StatusBadge>,
          <RowActions key={`${id}-actions`} />,
        ])}
      />
      {certificateOpen && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-navy/70 p-4 backdrop-blur-sm" onClick={() => setCertificateOpen(false)}>
          <div className="w-full max-w-3xl rounded-2xl bg-card p-4 shadow-2xl sm:p-8" onClick={(event) => event.stopPropagation()}>
            <Panel title="Certificate preview" description="Baptism · BAP-2026-148" action={<button className="flex items-center gap-2 text-xs font-bold text-accent"><Download className="h-4 w-4" />Generate PDF</button>}>
              <div className="rounded-xl border-4 border-double border-amber-600/40 bg-background p-8 text-center">
                <Award className="mx-auto h-12 w-12 text-accent" />
                <p className="mt-4 text-xs uppercase tracking-[.3em] text-muted-foreground">Sacrament of Baptism</p>
                <h3 className="mt-4 font-heading text-3xl font-bold">Chisom Okeke</h3>
                <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-muted-foreground">was baptized in this parish on the twentieth day of July, 2026, in accordance with the rites of the Catholic Church.</p>
                <div className="mt-8 flex justify-around text-xs"><span>Fr. Michael<br /><strong>Celebrant</strong></span><FileCheck2 className="h-8 w-8 text-accent" /><span>Parish Seal<br /><strong>Official record</strong></span></div>
              </div>
            </Panel>
          </div>
        </div>
      )}
    </>
  );
}
