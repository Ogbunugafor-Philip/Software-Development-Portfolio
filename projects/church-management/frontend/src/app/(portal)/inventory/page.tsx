import type { Metadata } from "next";

import { InventoryScreen } from "../../../modules/inventory";

export const metadata: Metadata = { title: "Inventory" };

export default function Page() {
  return <InventoryScreen />;
}
