"use client";

import { Bell, CheckCheck, Circle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const initialNotifications = [
  {
    id: 1,
    title: "New parishioner registration",
    detail: "Ada Okafor completed her member profile.",
    time: "5 min ago",
    unread: true,
    tone: "bg-emerald-500",
  },
  {
    id: 2,
    title: "Payment awaiting review",
    detail: "Harvest thanksgiving receipt needs approval.",
    time: "24 min ago",
    unread: true,
    tone: "bg-amber-500",
  },
  {
    id: 3,
    title: "Inventory threshold reached",
    detail: "Communion wafers are below the reorder level.",
    time: "Yesterday",
    unread: false,
    tone: "bg-sky-500",
  },
];

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);
  const rootRef = useRef<HTMLDivElement>(null);
  const unreadCount = notifications.filter((item) => item.unread).length;

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="relative rounded-xl border border-border bg-card p-2.5 text-muted-foreground transition hover:bg-muted hover:text-foreground"
        aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
        aria-expanded={open}
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <section className="fixed inset-x-3 top-20 z-50 overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-12 sm:w-96">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <h2 className="font-heading text-sm font-bold">Notifications</h2>
              <p className="text-xs text-muted-foreground">
                {unreadCount} unread update{unreadCount === 1 ? "" : "s"}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setNotifications((items) =>
                  items.map((item) => ({ ...item, unread: false })),
                )
              }
              disabled={unreadCount === 0}
              className="flex items-center gap-1 text-xs font-semibold text-accent disabled:opacity-40"
            >
              <CheckCheck className="h-4 w-4" />
              Clear all
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto">
            {notifications.map((notification) => (
              <button
                type="button"
                key={notification.id}
                onClick={() =>
                  setNotifications((items) =>
                    items.map((item) =>
                      item.id === notification.id
                        ? { ...item, unread: false }
                        : item,
                    ),
                  )
                }
                className={`flex w-full gap-3 border-b border-border px-4 py-3 text-left last:border-0 hover:bg-muted/70 ${
                  notification.unread ? "bg-accent/5" : ""
                }`}
              >
                <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${notification.tone}`} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-start justify-between gap-2">
                    <span className="text-sm font-semibold">{notification.title}</span>
                    {notification.unread && (
                      <Circle className="mt-1 h-2 w-2 shrink-0 fill-accent text-accent" />
                    )}
                  </span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-muted-foreground">
                    {notification.detail}
                  </span>
                  <span className="mt-1 block text-[11px] font-medium text-muted-foreground">
                    {notification.time}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
