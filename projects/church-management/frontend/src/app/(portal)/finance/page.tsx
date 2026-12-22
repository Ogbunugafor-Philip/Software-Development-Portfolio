import type { Metadata } from "next";

import { FinanceScreen } from "../../../modules/finance";

export const metadata: Metadata = { title: "Finance" };

export default function Page() {
  return <FinanceScreen />;
}
