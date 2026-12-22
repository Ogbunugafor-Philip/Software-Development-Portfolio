import type { Metadata } from "next";

import { SacramentsScreen } from "../../../modules/sacraments";

export const metadata: Metadata = { title: "Sacraments" };

export default function Page() {
  return <SacramentsScreen />;
}
