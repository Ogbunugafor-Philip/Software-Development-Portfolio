import type { Metadata } from "next";

import { DashboardFrame } from "../../../modules/dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default function Page() {
  return <DashboardFrame />;
}
