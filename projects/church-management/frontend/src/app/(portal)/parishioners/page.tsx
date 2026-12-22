import type { Metadata } from "next";

import { ParishionersScreen } from "../../../modules/parishioners";

export const metadata: Metadata = { title: "Parishioners" };

export default function Page() {
  return <ParishionersScreen />;
}
