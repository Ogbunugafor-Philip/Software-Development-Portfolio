import {
  Activity,
  Boxes,
  CalendarDays,
  CircleDollarSign,
  FileText,
  HeartHandshake,
  LayoutDashboard,
  Settings,
  ShieldCheck,
  Users,
} from "lucide-react";

export const navigationItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  {
    label: "People",
    icon: Users,
    children: [
      { label: "Parishioners", href: "/parishioners" },
      { label: "Families", href: "/families" },
      { label: "Users", href: "/users" },
    ],
  },
  {
    label: "Ministry",
    icon: HeartHandshake,
    children: [
      { label: "Sacraments", href: "/sacraments" },
      { label: "Organizations", href: "/organizations" },
      { label: "Activities", href: "/activities" },
    ],
  },
  { label: "Finance", href: "/finance", icon: CircleDollarSign },
  { label: "Inventory", href: "/inventory", icon: Boxes },
  { label: "Calendar", href: "/activities", icon: CalendarDays },
  { label: "Parish Journal", href: "/parish-journal", icon: Activity },
  { label: "Reports", href: "/reports", icon: FileText },
  { label: "Administration", href: "/settings", icon: ShieldCheck },
  { label: "Settings", href: "/settings", icon: Settings },
] as const;
