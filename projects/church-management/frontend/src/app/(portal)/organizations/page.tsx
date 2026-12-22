import type { Metadata } from "next";

import { OrganizationsScreen } from "../../../modules/organizations";

export const metadata: Metadata = { title: "Organizations" };

export default function Page() {
  return <OrganizationsScreen />;
}
