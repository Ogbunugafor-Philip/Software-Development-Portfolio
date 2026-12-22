import type { Metadata } from "next";

import { FamiliesScreen } from "../../../modules/families";

export const metadata: Metadata = { title: "Families" };

export default function Page() {
  return <FamiliesScreen />;
}
