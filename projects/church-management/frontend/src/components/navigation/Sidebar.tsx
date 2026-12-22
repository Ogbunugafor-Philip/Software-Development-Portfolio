"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronLeft, X } from "lucide-react";
import { useEffect, useState } from "react";

import { SystemLogo } from "../common/SystemLogo";
import { navigationItems } from "./navigationItems";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onToggleCollapsed: () => void;
}

export function Sidebar({
  collapsed,
  mobileOpen,
  onCloseMobile,
  onToggleCollapsed,
}: SidebarProps) {
  const pathname = usePathname();
  const [openGroups, setOpenGroups] = useState<string[]>(["People"]);

  useEffect(() => {
    onCloseMobile();
  }, [pathname, onCloseMobile]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/dashboard" && pathname.startsWith(`${href}/`));

  return (
    <>
      <button
        type="button"
        aria-label="Close navigation"
        className={`fixed inset-0 z-40 bg-navy/60 backdrop-blur-sm transition-opacity lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onCloseMobile}
      />

      <aside
        aria-label="Primary navigation"
        className={`fixed inset-y-0 left-0 z-50 flex border-r border-border bg-card transition-all duration-300 lg:sticky lg:top-0 lg:z-30 lg:h-screen ${
          collapsed ? "lg:w-20" : "lg:w-72"
        } ${mobileOpen ? "w-72 translate-x-0" : "w-72 -translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex h-20 items-center border-b border-border px-4">
            <SystemLogo
              className="flex min-w-0 items-center gap-3"
              showTitle={!collapsed}
            />
            <button
              type="button"
              onClick={onCloseMobile}
              className="ml-auto rounded-lg p-2 text-muted-foreground hover:bg-muted lg:hidden"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 space-y-1 overflow-y-auto p-3">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const hasChildren = "children" in item;
              const groupOpen = openGroups.includes(item.label);
              const childActive =
                hasChildren &&
                item.children.some((child) => isActive(child.href));

              if (hasChildren) {
                return (
                  <div key={item.label}>
                    <button
                      type="button"
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                        childActive
                          ? "bg-accent/10 text-accent"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                      onClick={() =>
                        setOpenGroups((current) =>
                          current.includes(item.label)
                            ? current.filter((label) => label !== item.label)
                            : [...current, item.label],
                        )
                      }
                      aria-expanded={groupOpen}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      {!collapsed && (
                        <>
                          <span className="flex-1 text-left">{item.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform ${
                              groupOpen ? "rotate-180" : ""
                            }`}
                          />
                        </>
                      )}
                    </button>
                    {!collapsed && groupOpen && (
                      <div className="ml-5 mt-1 space-y-1 border-l border-border pl-5">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            aria-current={isActive(child.href) ? "page" : undefined}
                            className={`block rounded-md px-3 py-2 text-sm transition ${
                              isActive(child.href)
                                ? "bg-accent/10 font-medium text-accent"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive(item.href)
                      ? "bg-accent text-accent-foreground shadow-sm"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleCollapsed}
            className="m-3 hidden items-center justify-center gap-2 rounded-lg border border-border px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground lg:flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            <ChevronLeft
              className={`h-4 w-4 transition-transform ${
                collapsed ? "rotate-180" : ""
              }`}
            />
            {!collapsed && <span>Collapse menu</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
