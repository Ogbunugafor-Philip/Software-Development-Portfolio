"use client";

import { CalendarDays, ChevronLeft, ChevronRight, Clock, MapPin } from "lucide-react";
import { useState } from "react";

import {
  PageHeader,
  Panel,
  StatusBadge,
} from "../../components/common/ScreenPrimitives";

const days = Array.from({ length: 35 }, (_, index) => index - 2);
const events: Record<number, string[]> = {
  5: ["Morning Mass"],
  8: ["CWO meeting"],
  12: ["Youth retreat"],
  19: ["Baptisms", "Choir rehearsal"],
  23: ["Finance council"],
  26: ["Sunday Masses"],
};

export function ActivitiesScreen() {
  const [view, setView] = useState<"month" | "agenda">("month");
  return (
    <>
      <PageHeader eyebrow="Schedule" title="Activities & calendar" description="Coordinate masses, meetings, pastoral visits, and parish events." action="Schedule activity" />
      <div className="grid gap-5 xl:grid-cols-[1fr_320px]">
        <Panel
          title="July 2026"
          description="Parish master calendar"
          action={
            <div className="flex items-center gap-1">
              <button className="rounded-lg border border-border p-2"><ChevronLeft className="h-4 w-4" /></button>
              <button className="rounded-lg border border-border p-2"><ChevronRight className="h-4 w-4" /></button>
              <div className="ml-2 flex rounded-lg bg-muted p-1 text-xs">
                {(["month", "agenda"] as const).map((mode) => (
                  <button key={mode} onClick={() => setView(mode)} className={`rounded-md px-2 py-1 capitalize ${view === mode ? "bg-card font-bold shadow-sm" : "text-muted-foreground"}`}>{mode}</button>
                ))}
              </div>
            </div>
          }
        >
          {view === "month" ? (
            <>
              <div className="grid grid-cols-7 border-b border-border pb-2 text-center text-[10px] font-bold uppercase text-muted-foreground">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => <span key={day}>{day}</span>)}
              </div>
              <div className="grid grid-cols-7">
                {days.map((day, index) => (
                  <button key={index} className={`min-h-20 border-b border-r border-border p-1 text-left last:border-r-0 sm:min-h-24 sm:p-2 ${day < 1 || day > 31 ? "bg-muted/30 text-muted-foreground" : "hover:bg-muted/50"}`}>
                    <span className={`grid h-6 w-6 place-items-center rounded-full text-xs ${day === 23 ? "bg-accent font-bold text-white" : ""}`}>{day < 1 ? 30 + day : day > 31 ? day - 31 : day}</span>
                    {events[day]?.map((event) => <span key={event} className="mt-1 hidden truncate rounded bg-accent/10 px-1.5 py-1 text-[9px] font-semibold text-accent sm:block">{event}</span>)}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-3">
              {Object.entries(events).map(([day, dayEvents]) => dayEvents.map((event) => (
                <div key={`${day}-${event}`} className="flex items-center gap-4 rounded-xl bg-muted/50 p-4">
                  <strong className="grid h-10 w-10 place-items-center rounded-lg bg-accent text-white">{day}</strong>
                  <span className="flex-1 text-sm font-semibold">{event}</span><StatusBadge>Scheduled</StatusBadge>
                </div>
              )))}
            </div>
          )}
        </Panel>
        <div className="space-y-5">
          <Panel title="Today's masses" description="Thursday, 23 July">
            <ul className="space-y-3">
              {[["06:00", "Morning Mass", "Main church"], ["12:30", "Barracks Mass", "St. Michael Chapel"], ["18:00", "Evening Mass", "Main church"]].map(([time, title, location]) => (
                <li key={time} className="rounded-xl border border-border p-3">
                  <div className="flex items-center justify-between"><strong className="text-sm">{title}</strong><StatusBadge>Scheduled</StatusBadge></div>
                  <p className="mt-2 flex gap-3 text-xs text-muted-foreground"><span className="flex gap-1"><Clock className="h-3.5 w-3.5" />{time}</span><span className="flex gap-1"><MapPin className="h-3.5 w-3.5" />{location}</span></p>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Upcoming" description="Next seven days">
            <div className="flex items-center gap-3"><CalendarDays className="h-8 w-8 text-accent" /><div><strong className="text-sm">7 scheduled activities</strong><p className="text-xs text-muted-foreground">2 require confirmation</p></div></div>
          </Panel>
        </div>
      </div>
    </>
  );
}
