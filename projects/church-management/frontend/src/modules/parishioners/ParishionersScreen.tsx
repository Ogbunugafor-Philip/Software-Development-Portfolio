"use client";

import { Mail, MapPin, Phone, UserRound, X } from "lucide-react";
import { useState } from "react";

import {
  DataTable,
  FilterBar,
  PageHeader,
  Panel,
  RowActions,
  StatusBadge,
} from "../../components/common/ScreenPrimitives";

const parishioners = [
  ["P-04286", "Ada Okafor", "St. Michael Zone", "0803 442 1980", "Active"],
  ["P-04285", "Chinedu Eze", "Sacred Heart Zone", "0705 113 8274", "Active"],
  ["P-04284", "Grace Nwosu", "St. Jude Zone", "0816 902 4431", "Pending"],
  ["P-04283", "Ifeanyi Obi", "Holy Family Zone", "0902 113 8201", "Inactive"],
];

export function ParishionersScreen() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <PageHeader
        eyebrow="People"
        title="Parishioners"
        description="Manage member profiles, pastoral details, family relationships, and participation."
        action="Add parishioner"
        onAction={() => setModalOpen(true)}
      />
      <div className="grid gap-5 xl:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <FilterBar
            placeholder="Search name, ID, phone, or zone…"
            filters={["Membership status", "Pastoral zone", "Age group"]}
          />
          <DataTable
            columns={["Member ID", "Name", "Pastoral zone", "Phone", "Status", "Actions"]}
            rows={parishioners.map(([id, name, zone, phone, status]) => [
              <span key={id} className="font-mono text-xs text-muted-foreground">{id}</span>,
              <strong key={name}>{name}</strong>,
              zone,
              phone,
              <StatusBadge key={status}>{status}</StatusBadge>,
              <RowActions key={`${id}-actions`} />,
            ])}
          />
        </div>
        <Panel title="Profile preview" description="Selected parishioner">
          <div className="text-center">
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-accent/10 text-accent">
              <UserRound className="h-9 w-9" />
            </div>
            <h3 className="mt-3 font-heading text-lg font-bold">Ada Okafor</h3>
            <StatusBadge>Active</StatusBadge>
          </div>
          <dl className="mt-5 space-y-3 border-t border-border pt-5 text-sm">
            <div className="flex gap-2"><Phone className="h-4 w-4 text-accent" /><span>0803 442 1980</span></div>
            <div className="flex gap-2"><Mail className="h-4 w-4 text-accent" /><span className="truncate">ada.okafor@example.org</span></div>
            <div className="flex gap-2"><MapPin className="h-4 w-4 text-accent" /><span>St. Michael Pastoral Zone</span></div>
          </dl>
          <button className="mt-5 w-full rounded-xl border border-border py-2.5 text-sm font-bold hover:bg-muted">
            Open full profile
          </button>
        </Panel>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-navy/70 p-4 backdrop-blur-sm">
          <section role="dialog" aria-modal="true" aria-labelledby="parishioner-modal-title" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border p-5">
              <div>
                <h2 id="parishioner-modal-title" className="font-heading text-lg font-bold">Add parishioner</h2>
                <p className="text-xs text-muted-foreground">Preview of the member record form.</p>
              </div>
              <button onClick={() => setModalOpen(false)} className="rounded-lg p-2 hover:bg-muted" aria-label="Close modal"><X className="h-5 w-5" /></button>
            </div>
            <form className="grid gap-4 p-5 sm:grid-cols-2">
              {["First name", "Last name", "Email address", "Phone number", "Date of birth", "Occupation"].map((label) => (
                <label key={label} className="text-sm font-semibold">
                  {label}
                  <input className="mt-2 h-11 w-full rounded-xl border border-border bg-background px-3 font-normal outline-none focus:border-accent" />
                </label>
              ))}
              <label className="text-sm font-semibold sm:col-span-2">
                Pastoral zone
                <select className="mt-2 h-11 w-full rounded-xl border border-border bg-background px-3 font-normal"><option>Select a zone</option><option>St. Michael Zone</option><option>Holy Family Zone</option></select>
              </label>
              <div className="flex justify-end gap-2 border-t border-border pt-4 sm:col-span-2">
                <button type="button" onClick={() => setModalOpen(false)} className="rounded-xl border border-border px-4 py-2.5 text-sm font-bold">Cancel</button>
                <button type="button" className="rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-white">Save parishioner</button>
              </div>
            </form>
          </section>
        </div>
      )}
    </>
  );
}
